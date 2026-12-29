import { z } from 'zod'
import { GRADES, SUBJECTS, subjectsFor, type Subject } from './syllabus.js'

/** Types and validation shared by the browser, the API and saved Supabase rows. */

export const DIFFICULTIES = ['Easy', 'Medium', 'Challenge'] as const
export const QUESTION_TYPES = ['multiple_choice', 'true_false', 'short_answer', 'long_answer'] as const
export const LANGUAGES = ['en', 'zh', 'bilingual'] as const
export const MIN_QUESTIONS = 1
export const MAX_QUESTIONS = 30
export const MAX_TOPICS = 8
export const MAX_TOPIC_LENGTH = 100
export const MAX_NOTES_LENGTH = 600
export const MAX_INSTRUCTION_LENGTH = 300

export type Difficulty = (typeof DIFFICULTIES)[number]
export type LanguageMode = (typeof LANGUAGES)[number]
export type LanguageCode = 'en' | 'ms' | 'zh'

const text = z.string().trim().min(1)

const detailsSchema = z.object({
  subject: z.enum(SUBJECTS),
  grade: z.enum(GRADES),
  topics: z.array(text.max(MAX_TOPIC_LENGTH)).min(1).max(MAX_TOPICS),
  difficulty: z.enum(DIFFICULTIES),
  questionCount: z.number().int().min(MIN_QUESTIONS).max(MAX_QUESTIONS),
  language: z.enum(LANGUAGES),
  /** What the student finds hard. Sent to the model, never printed or saved. */
  studentNotes: z.string().trim().max(MAX_NOTES_LENGTH).optional(),
})
export type WorksheetRequest = z.infer<typeof detailsSchema>

export const worksheetRequestSchema = detailsSchema.refine(
  ({ grade, subject }) => subjectsFor(grade).includes(subject),
  { path: ['subject'], message: 'is not taught at this level' },
)

/**
 * `...Translation` fields are only present on bilingual worksheets. Worksheets
 * saved before languages were added do not have them and remain valid.
 */
export const questionSchema = z.object({
  number: z.number().int().min(1),
  type: z.enum(QUESTION_TYPES),
  prompt: text,
  promptTranslation: text.optional(),
  options: z.array(text).optional(),
  optionsTranslation: z.array(text).optional(),
  hint: text.optional(),
  hintTranslation: text.optional(),
  answer: text,
  answerTranslation: text.optional(),
  explanation: text,
  explanationTranslation: text.optional(),
})
export type Question = z.infer<typeof questionSchema>

const baseWorksheetSchema = z.object({
  title: text,
  titleTranslation: text.optional(),
  learningObjectives: z.array(text).length(3),
  learningObjectivesTranslation: z.array(text).length(3).optional(),
  lessonSummary: text,
  lessonSummaryTranslation: text.optional(),
  questions: z.array(questionSchema).min(MIN_QUESTIONS).max(MAX_QUESTIONS),
})
export type Worksheet = z.infer<typeof baseWorksheetSchema>

/** The JSON Schema for the model: translations are required or absent, never optional. */
export function modelSchema(language: LanguageMode) {
  if (language === 'bilingual') {
    const question = questionSchema.required({ promptTranslation: true, answerTranslation: true, explanationTranslation: true })
    return baseWorksheetSchema
      .required({ titleTranslation: true, learningObjectivesTranslation: true, lessonSummaryTranslation: true })
      .extend({ questions: z.array(question).min(MIN_QUESTIONS).max(MAX_QUESTIONS) })
  }
  const question = questionSchema.omit({
    promptTranslation: true, optionsTranslation: true, hintTranslation: true, answerTranslation: true, explanationTranslation: true,
  })
  return baseWorksheetSchema
    .omit({ titleTranslation: true, learningObjectivesTranslation: true, lessonSummaryTranslation: true })
    .extend({ questions: z.array(question).min(MIN_QUESTIONS).max(MAX_QUESTIONS) })
}

/** Rules a JSON Schema cannot express. */
function checkOptions(worksheet: Worksheet, ctx: z.RefinementCtx) {
  worksheet.questions.forEach((question, index) => {
    if (question.type !== 'multiple_choice') return
    const options = question.options ?? []
    const issue = (field: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: ['questions', index, field], message })
    if (options.length < 3 || options.length > 5) issue('options', 'needs 3 to 5 options')
    else if (!options.includes(question.answer)) issue('answer', 'must match one option exactly')
    if (question.promptTranslation && question.optionsTranslation?.length !== options.length) {
      issue('optionsTranslation', 'must translate every option')
    }
  })
}

export const worksheetSchema = baseWorksheetSchema.superRefine(checkOptions)

export function checkedModelSchema(language: LanguageMode) {
  return modelSchema(language).superRefine((worksheet, ctx) => checkOptions(worksheet as Worksheet, ctx))
}

export const refineRequestSchema = z.object({
  details: detailsSchema,
  worksheet: worksheetSchema,
  instruction: text.max(MAX_INSTRUCTION_LENGTH),
})
export type RefineRequest = z.infer<typeof refineRequestSchema>

/**
 * Which language each part of the sheet uses. Language subjects keep their
 * questions in the language being taught, whatever the tutor picks for notes.
 */
export function sheetLanguages(subject: Subject, mode: LanguageMode) {
  const taught: LanguageCode | null =
    subject === 'English' ? 'en' : subject === 'Bahasa Melayu' ? 'ms' : subject === 'Mandarin' ? 'zh' : null

  if (mode === 'bilingual') {
    const main: LanguageCode = taught ?? 'en'
    const translation: LanguageCode = main === 'zh' ? 'en' : 'zh'
    return { questions: main, notes: main, translation }
  }
  // A fully Malay sheet is the default for Bahasa Melayu, in place of English notes.
  const notes: LanguageCode = mode === 'en' && taught === 'ms' ? 'ms' : mode
  return { questions: taught ?? notes, notes, translation: null }
}

export interface GenerateResponse {
  /** "sample" means a prepared worksheet was returned instead of a generated one. */
  source: 'generated' | 'sample'
  /** Describes the worksheet returned. For samples this can differ from the request. */
  details: WorksheetRequest
  worksheet: Worksheet
  /** What a refine request changed, or why it changed nothing. */
  note?: string
}

export interface StatusResponse {
  live: boolean
}

export type GenerateErrorCode =
  | 'invalid_request'
  | 'rate_limited'
  | 'bad_output'
  | 'timeout'
  | 'provider_error'

export interface GenerateErrorResponse {
  error: { code: GenerateErrorCode; message: string }
}
