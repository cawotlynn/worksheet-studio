import type { Grade } from '../../shared/syllabus.js'
import type { LanguageCode, Question } from '../../shared/worksheet.js'

/** One string when both languages are identical (numbers), otherwise a pair. */
export type Text = string | [string, string]

export interface SampleQuestion {
  type: Question['type']
  prompt: Text
  options?: Text[]
  answer: Text
  explanation: Text
  hint: Text
}

/** A hand-written worksheet for demo mode. Questions run from easiest to hardest. */
export interface Sample {
  languages: [LanguageCode, LanguageCode]
  grade: Grade
  topic: string
  title: Text
  learningObjectives: [Text, Text, Text]
  lessonSummary: Text
  questions: SampleQuestion[]
}
