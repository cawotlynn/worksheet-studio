import type { Grade, Subject } from '../../shared/syllabus'
import type { LanguageCode, LanguageMode } from '../../shared/worksheet'

/** Text printed on the handout, in the language of the sheet's notes. */
const LABELS = {
  en: {
    name: 'Name', className: 'Class', date: 'Date', score: 'Score',
    objectives: 'Learning objectives', summary: 'Before you start', questions: 'Questions',
    hint: 'Hint', answer: 'Answer', explanation: 'Explanation', answerKey: 'Answer key',
  },
  ms: {
    name: 'Nama', className: 'Kelas', date: 'Tarikh', score: 'Markah',
    objectives: 'Objektif pembelajaran', summary: 'Sebelum bermula', questions: 'Soalan',
    hint: 'Petunjuk', answer: 'Jawapan', explanation: 'Penjelasan', answerKey: 'Skema jawapan',
  },
  zh: {
    name: '姓名', className: '班级', date: '日期', score: '分数',
    objectives: '学习目标', summary: '开始之前', questions: '题目',
    hint: '提示', answer: '答案', explanation: '解释', answerKey: '参考答案',
  },
}
export type SheetLabels = (typeof LABELS)['en']

/** Bilingual sheets show both labels, such as "Name 姓名". */
export function sheetLabels(notes: LanguageCode, translation: LanguageCode | null): SheetLabels {
  if (!translation) return LABELS[notes]
  const keys = Object.keys(LABELS.en) as (keyof SheetLabels)[]
  return Object.fromEntries(keys.map((key) => [key, `${LABELS[notes][key]} ${LABELS[translation][key]}`])) as SheetLabels
}

export const TRUE_FALSE: Record<LanguageCode, [string, string]> = {
  en: ['True', 'False'],
  ms: ['Betul', 'Salah'],
  zh: ['对', '错'],
}

export const HTML_LANG: Record<LanguageCode, string> = { en: 'en', ms: 'ms', zh: 'zh-Hans' }

const CHINESE_SUBJECTS: Record<Subject, string> = {
  Mathematics: '数学', 'Additional Mathematics': '高级数学', Science: '科学', Physics: '物理', Chemistry: '化学',
  Biology: '生物', English: '英文', 'Bahasa Melayu': '国文', Mandarin: '华文', Geography: '地理', History: '历史',
}
const CHINESE_NUMBERS = ['一', '二', '三', '四', '五', '六']

/** The line above the title, such as "Mathematics, Primary 4" or "数学，四年级". */
export function sheetHeading(subject: Subject, grade: Grade, notes: LanguageCode): string {
  const level = Number(grade.at(-1))
  const primary = grade.startsWith('Primary')
  if (notes === 'zh') {
    return `${CHINESE_SUBJECTS[subject]}，${primary ? `${CHINESE_NUMBERS[level - 1]}年级` : `中${CHINESE_NUMBERS[level - 1]}`}`
  }
  if (notes === 'ms') return `${subject}, ${primary ? 'Tahun' : 'Tingkatan'} ${level}`
  return `${subject}, ${grade}`
}

/** Names for the three language choices. Bahasa Melayu sheets use Malay in place of English. */
export function languageOptions(subject: Subject): { value: LanguageMode; label: string }[] {
  const malay = subject === 'Bahasa Melayu'
  return [
    { value: 'en', label: malay ? 'BM' : 'English' },
    { value: 'zh', label: '中文' },
    { value: 'bilingual', label: `Bilingual (${malay ? 'BM' : 'EN'} + 中文)` },
  ]
}
