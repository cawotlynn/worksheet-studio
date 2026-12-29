import type { Subject } from '../../shared/syllabus'
import type { WorksheetRequest } from '../../shared/worksheet'

export const DEFAULT_REQUEST: WorksheetRequest = {
  subject: 'Mathematics',
  grade: 'Primary 4',
  topics: [],
  difficulty: 'Medium',
  questionCount: 6,
  language: 'en',
  studentNotes: '',
}

/** Each matches a demo sample exactly, with spare questions left for “Make Q3 harder”. */
export const PRESETS: { title: string; description: string; request: WorksheetRequest }[] = [
  {
    title: 'Bilingual fractions',
    description: 'Primary 4 Mathematics in English and 中文, 6 questions',
    request: { ...DEFAULT_REQUEST, topics: ['Fractions'], language: 'bilingual' },
  },
  {
    title: 'Quadratic functions',
    description: 'Form 4 Additional Mathematics in English, 6 questions',
    request: {
      ...DEFAULT_REQUEST, subject: 'Additional Mathematics', grade: 'Form 4', topics: ['Quadratic Functions'],
    },
  },
  {
    title: '光合作用',
    description: 'Primary 4 Science in 中文, 6 questions on photosynthesis',
    request: { ...DEFAULT_REQUEST, subject: 'Science', topics: ['Photosynthesis'], language: 'zh' },
  },
]

const CALCULATION = ['Struggles with word problems', 'Skips working steps', 'Makes careless calculation errors', 'Forgets units']
const LANGUAGE = ['Limited vocabulary', 'Makes grammar mistakes', 'Struggles with reading comprehension', 'Writes very short answers']
const CONTENT = ['Mixes up key terms', 'Gives answers without reasons', 'Struggles with long questions', 'Memorises without understanding']

/** Common weaknesses offered as one-click tags. */
export const WEAKNESSES: Record<Subject, string[]> = {
  Mathematics: ['Confuses denominators', ...CALCULATION],
  'Additional Mathematics': ['Makes sign errors', 'Weak in algebra', 'Struggles with word problems', 'Skips working steps'],
  Science: CONTENT,
  Physics: ['Unsure which formula to use', ...CALCULATION],
  Chemistry: ['Struggles to balance equations', 'Confuses moles and mass', 'Mixes up key terms', 'Skips working steps'],
  Biology: CONTENT,
  English: ['Mixes up verb tenses', ...LANGUAGE],
  'Bahasa Melayu': ['Keliru dengan imbuhan', ...LANGUAGE],
  Mandarin: ['Confuses similar characters', ...LANGUAGE],
  Geography: ['Struggles to read maps and graphs', ...CONTENT],
  History: ['Mixes up dates and events', ...CONTENT],
}
