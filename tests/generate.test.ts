import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SUBJECTS } from '../shared/syllabus'
import {
  checkedModelSchema,
  DIFFICULTIES,
  LANGUAGES,
  MAX_QUESTIONS,
  MIN_QUESTIONS,
  modelSchema,
  type WorksheetRequest,
} from '../shared/worksheet'

const { generateContent } = vi.hoisted(() => ({ generateContent: vi.fn() }))
vi.mock('@google/genai', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@google/genai')>()),
  GoogleGenAI: class {
    models = { generateContent }
  },
}))

import { ApiError } from '@google/genai'
import { z } from 'zod'
import generateApi from '../api/generate'
import refineApi from '../api/refine'
import statusApi from '../api/status'
import { getSample, SAMPLES } from '../server/samples'

const details: WorksheetRequest = {
  subject: 'Science',
  grade: 'Form 2',
  topics: ['Force and Motion', 'Heat'],
  language: 'en',
  difficulty: 'Medium',
  questionCount: 4,
}

const send = (api: typeof generateApi, body: unknown) =>
  api.fetch(new Request('http://localhost/api', { method: 'POST', body: JSON.stringify(body) }))
const post = (body: unknown) => send(generateApi, body)
const refine = (body: unknown) => send(refineApi, body)

const validReply = () => JSON.stringify(getSample(details).worksheet)

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  vi.unstubAllEnvs()
  generateContent.mockReset()
})

describe('samples', () => {
  it.each(SUBJECTS)('%s is valid in every language, difficulty and question count', (subject) => {
    for (const language of LANGUAGES) {
      const schema = checkedModelSchema(language)
      for (const difficulty of DIFFICULTIES) {
        for (let questionCount = MIN_QUESTIONS; questionCount <= MAX_QUESTIONS; questionCount++) {
          const sample = getSample({ ...details, subject, difficulty, questionCount, language })
          const expected = Math.min(questionCount, SAMPLES[subject].questions.length)
          expect(schema.safeParse(sample.worksheet).error).toBeUndefined()
          expect(sample.details.questionCount).toBe(expected)
          expect(sample.worksheet.questions.map((q) => q.number)).toEqual(Array.from({ length: expected }, (_, i) => i + 1))
        }
      }
    }
  })

  it('use the chosen language, and keep language subjects in the language being taught', () => {
    const title = (subject: WorksheetRequest['subject'], language: WorksheetRequest['language']) =>
      getSample({ ...details, subject, language }).worksheet
    expect(title('Mathematics', 'zh').title).toBe('分数练习')
    expect(title('Mathematics', 'bilingual')).toMatchObject({ title: 'Working with Fractions', titleTranslation: '分数练习' })
    expect(title('Mathematics', 'en').titleTranslation).toBeUndefined()
    const english = title('English', 'zh')
    expect(english.questions[0].prompt).toMatch(/^[ -~“”‘’]+$/)
    expect(english.lessonSummary).toMatch(/过去时/)
    expect(title('Mandarin', 'en').lessonSummary).toMatch(/^A measure word/)
  })
})

describe('demo mode', () => {
  it('returns a sample labelled with its own topic when there is no API key', async () => {
    vi.stubEnv('GEMINI_API_KEY', '')
    const body = await (await post(details)).json()
    expect(body.source).toBe('sample')
    expect(body.details.topics).toEqual(['Photosynthesis'])
    expect(generateContent).not.toHaveBeenCalled()
  })
})

describe('live mode', () => {
  beforeEach(() => vi.stubEnv('GEMINI_API_KEY', 'test-key'))

  it('returns the generated worksheet', async () => {
    generateContent.mockResolvedValue({ text: validReply() })
    const response = await post(details)
    const body = await response.json()
    expect(response.status).toBe(200)
    expect(body.source).toBe('generated')
    expect(body.details).toEqual(details)
    expect(body.worksheet.questions).toHaveLength(4)
  })

  it('rejects bad input before calling the model', async () => {
    expect((await post({ ...details, topics: [] })).status).toBe(400)
    expect((await post({ ...details, questionCount: 31 })).status).toBe(400)
    expect((await post({ ...details, subject: 'Physics' })).status).toBe(400)
    expect(generateContent).not.toHaveBeenCalled()
  })

  it('sends the topics and student notes to the model', async () => {
    generateContent.mockResolvedValue({ text: validReply() })
    await post({ ...details, studentNotes: 'mixes up mass and weight' })
    const { contents } = generateContent.mock.calls[0][0]
    expect(contents).toContain('mixes up mass and weight')
    expect(contents).toContain('Heat')
  })

  it('rejects a bilingual worksheet with missing translations', async () => {
    generateContent.mockResolvedValue({ text: validReply() })
    expect((await post({ ...details, language: 'bilingual' })).status).toBe(502)
    const bilingual = getSample({ ...details, language: 'bilingual' }).worksheet
    generateContent.mockResolvedValue({ text: JSON.stringify(bilingual) })
    expect((await post({ ...details, language: 'bilingual' })).status).toBe(200)
  })

  it('retries once when the model returns broken JSON', async () => {
    generateContent.mockResolvedValueOnce({ text: '{"title": ' }).mockResolvedValueOnce({ text: validReply() })
    expect((await post(details)).status).toBe(200)
    expect(generateContent).toHaveBeenCalledTimes(2)
  })

  it('rejects a multiple choice answer that is not one of the options', async () => {
    const worksheet = getSample(details).worksheet
    worksheet.questions[0] = { ...worksheet.questions[0], type: 'multiple_choice', options: ['A', 'B', 'C'], answer: 'D' }
    generateContent.mockResolvedValue({ text: JSON.stringify(worksheet) })
    const response = await post(details)
    expect(response.status).toBe(502)
    expect((await response.json()).error.code).toBe('bad_output')
  })

  it('reports rate limits as 429', async () => {
    generateContent.mockRejectedValue(new ApiError({ status: 429, message: 'quota' }))
    const response = await post(details)
    expect(response.status).toBe(429)
    expect((await response.json()).error.code).toBe('rate_limited')
  })

  it('does not leak provider error details', async () => {
    generateContent.mockRejectedValue(new Error('secret detail'))
    const response = await post(details)
    expect(response.status).toBe(502)
    expect(await response.text()).not.toContain('secret detail')
  })
})

describe('model schema', () => {
  it('requires translations only for bilingual worksheets', () => {
    expect(JSON.stringify(z.toJSONSchema(modelSchema('bilingual')))).toContain('promptTranslation')
    expect(JSON.stringify(z.toJSONSchema(modelSchema('zh')))).not.toContain('Translation')
  })
})

describe('refine in demo mode', () => {
  beforeEach(() => vi.stubEnv('GEMINI_API_KEY', ''))
  const sample = getSample({ ...details, subject: 'Mathematics', grade: 'Primary 4', language: 'bilingual', questionCount: 6 })
  const ask = async (instruction: string) => (await refine({ ...sample, instruction })).json()

  it('swaps one question for a harder or easier one', async () => {
    for (const instruction of ['Make Q3 harder', 'Make question 3 easier']) {
      const { worksheet, note } = await ask(instruction)
      expect(note).toMatch(/Swapped question 3/)
      expect(worksheet.questions).toHaveLength(6)
      expect(worksheet.questions[2]).toMatchObject({ number: 3 })
      expect(worksheet.questions[2].prompt).not.toBe(sample.worksheet.questions[2].prompt)
      expect(worksheet.questions.toSpliced(2, 1)).toEqual(sample.worksheet.questions.toSpliced(2, 1))
      expect(new Set(worksheet.questions.map((q: { prompt: string }) => q.prompt)).size).toBe(6)
      expect(checkedModelSchema('bilingual').safeParse(worksheet).error).toBeUndefined()
    }
  })

  it('adds hints in both languages', async () => {
    const { worksheet, note } = await ask('Add more step-by-step hints')
    expect(note).toBe('Added 6 hints.')
    expect(worksheet.questions.every((q: { hint?: string; hintTranslation?: string }) => q.hint && q.hintTranslation)).toBe(true)
  })

  it('leaves the worksheet alone when it cannot help', async () => {
    for (const instruction of ['Turn it into a crossword', 'Make Q9 harder']) {
      const { worksheet, note } = await ask(instruction)
      expect(note).toMatch(/Nothing was changed/)
      expect(worksheet).toEqual(sample.worksheet)
    }
  })
})

describe('refine in live mode', () => {
  beforeEach(() => vi.stubEnv('GEMINI_API_KEY', 'test-key'))

  it('returns the changed worksheet, even with a different number of questions', async () => {
    const sample = getSample(details)
    const shorter = getSample({ ...details, questionCount: 2 }).worksheet
    generateContent.mockResolvedValue({ text: JSON.stringify(shorter) })
    const body = await (await refine({ ...sample, instruction: 'Remove two questions' })).json()
    expect(body.worksheet.questions).toHaveLength(2)
    expect(body.details.questionCount).toBe(2)
    expect(generateContent.mock.calls[0][0].contents).toContain('Remove two questions')
  })

  it('rejects an empty or very long instruction', async () => {
    const sample = getSample(details)
    expect((await refine({ ...sample, instruction: ' ' })).status).toBe(400)
    expect((await refine({ ...sample, instruction: 'x'.repeat(301) })).status).toBe(400)
  })
})

it('status reports whether a key is set, and nothing else', async () => {
  vi.stubEnv('GEMINI_API_KEY', 'secret-key')
  expect(await statusApi.fetch().json()).toEqual({ live: true })
  vi.stubEnv('GEMINI_API_KEY', '')
  expect(await statusApi.fetch().json()).toEqual({ live: false })
})
