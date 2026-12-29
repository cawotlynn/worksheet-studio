import type { Subject } from '../../shared/syllabus.js'
import { sheetLanguages, type LanguageMode, type Question, type Worksheet, type WorksheetRequest } from '../../shared/worksheet.js'
import { english, malay, mandarin } from './languages.js'
import { mathematics, science } from './primary.js'
import { additionalMathematics, biology, chemistry, geography, history, physics } from './secondary.js'
import type { Sample, SampleQuestion, Text } from './types.js'

export const SAMPLES: Record<Subject, Sample> = {
  Mathematics: mathematics,
  'Additional Mathematics': additionalMathematics,
  Science: science,
  Physics: physics,
  Chemistry: chemistry,
  Biology: biology,
  English: english,
  'Bahasa Melayu': malay,
  Mandarin: mandarin,
  Geography: geography,
  History: history,
}

/** Returns functions that read a sample's text in the languages the sheet needs. */
function readerFor(subject: Subject, mode: LanguageMode) {
  const [first] = SAMPLES[subject].languages
  const { questions, notes, translation } = sheetLanguages(subject, mode)
  const read = (text: Text, useFirst: boolean) => (typeof text === 'string' ? text : text[useFirst ? 0 : 1])
  return {
    question: (text: Text) => read(text, questions === first),
    notes: (text: Text) => read(text, notes === first),
    translation: translation ? (text: Text) => read(text, false) : null,
  }
}

function toQuestion(source: SampleQuestion, number: number, subject: Subject, mode: LanguageMode, withHint = false): Question {
  const { question, notes, translation } = readerFor(subject, mode)
  return {
    number,
    type: source.type,
    prompt: question(source.prompt),
    answer: question(source.answer),
    explanation: notes(source.explanation),
    ...(source.options && { options: source.options.map(question) }),
    ...(withHint && { hint: notes(source.hint) }),
    ...(translation && {
      promptTranslation: translation(source.prompt),
      answerTranslation: translation(source.answer),
      explanationTranslation: translation(source.explanation),
      ...(source.options && { optionsTranslation: source.options.map(translation) }),
      ...(withHint && { hintTranslation: translation(source.hint) }),
    }),
  }
}

/** Picks from the easy end, middle or hard end of the sample to suit the difficulty. */
export function getSample(request: WorksheetRequest): { details: WorksheetRequest; worksheet: Worksheet } {
  const { subject, language } = request
  const sample = SAMPLES[subject]
  const questionCount = Math.min(request.questionCount, sample.questions.length)
  const spare = sample.questions.length - questionCount
  const start = { Easy: 0, Medium: Math.floor(spare / 2), Challenge: spare }[request.difficulty]
  const { question, notes, translation } = readerFor(subject, language)

  return {
    details: { ...request, grade: sample.grade, topics: [sample.topic], questionCount },
    worksheet: {
      title: question(sample.title),
      learningObjectives: sample.learningObjectives.map(notes),
      lessonSummary: notes(sample.lessonSummary),
      ...(translation && {
        titleTranslation: translation(sample.title),
        learningObjectivesTranslation: sample.learningObjectives.map(translation),
        lessonSummaryTranslation: translation(sample.lessonSummary),
      }),
      questions: sample.questions
        .slice(start, start + questionCount)
        .map((source, index) => toQuestion(source, index + 1, subject, language)),
    },
  }
}

const DEMO_LIMITS =
  'Demo mode can add hints, or swap a question for an easier or harder one. Try “Make Q3 harder” or “Add hints”. Nothing was changed.'

/** Handles a few common requests with prepared questions, and says so when it cannot. */
export function refineSample(
  worksheet: Worksheet,
  details: WorksheetRequest,
  instruction: string,
): { worksheet: Worksheet; note: string } {
  const { subject, language } = details
  const bank = SAMPLES[subject].questions
  const { question: read } = readerFor(subject, language)
  const bankIndexes = worksheet.questions.map(({ prompt }) => bank.findIndex((entry) => read(entry.prompt) === prompt))
  const numberMatch = /(?:\bq(?:uestion)?\s*|第\s*)(\d+)/i.exec(instruction)
  const wanted = numberMatch ? Number(numberMatch[1]) : null
  const unchanged = (note: string) => ({ worksheet, note })

  if (wanted !== null && (wanted < 1 || wanted > worksheet.questions.length)) {
    return unchanged(`This worksheet has no question ${wanted}. Nothing was changed.`)
  }

  if (/hint|step|clue|提示|步骤/i.test(instruction)) {
    let added = 0
    const questions = worksheet.questions.map((question, index) => {
      const entry = bank[bankIndexes[index]]
      if (!entry || question.hint || (wanted !== null && wanted !== question.number)) return question
      added++
      return toQuestion(entry, question.number, subject, language, true)
    })
    if (!added) return unchanged('Demo mode has no more hints to add. Nothing was changed.')
    return { worksheet: { ...worksheet, questions }, note: `Added ${added === 1 ? 'a hint' : `${added} hints`}.` }
  }

  const harder = /hard|difficult|challeng|难/i.test(instruction)
  const easier = /eas(y|ier)|simpl|basic|简单|容易/i.test(instruction)
  if (harder === easier) return unchanged(DEMO_LIMITS)

  // Without a question number, swap the one furthest from what was asked for.
  const position = wanted !== null ? wanted - 1 : harder ? 0 : worksheet.questions.length - 1
  const current = bankIndexes[position]
  if (current < 0) return unchanged(DEMO_LIMITS)
  const unused = bank.map((_, index) => index).filter((index) => !bankIndexes.includes(index))
  const replacement = harder ? unused.find((index) => index > current) : unused.findLast((index) => index < current)
  const level = harder ? 'harder' : 'easier'
  if (replacement === undefined) {
    return unchanged(`This sample has no ${level} question left to swap in. Nothing was changed.`)
  }

  const previous = worksheet.questions[position]
  const questions = worksheet.questions.with(
    position,
    toQuestion(bank[replacement], previous.number, subject, language, Boolean(previous.hint)),
  )
  return { worksheet: { ...worksheet, questions }, note: `Swapped question ${previous.number} for ${harder ? 'a harder' : 'an easier'} one.` }
}
