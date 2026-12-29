import { expect, it } from 'vitest'
import { getSample, refineSample, SAMPLES } from '../server/samples'
import { GRADES, SUBJECTS, subjectsFor, topicsFor } from '../shared/syllabus'
import { MAX_TOPIC_LENGTH, worksheetRequestSchema } from '../shared/worksheet'
import { PRESETS } from '../src/lib/presets'

it('has unique topics for every subject at every level', () => {
  for (const grade of GRADES) {
    for (const subject of SUBJECTS) {
      const topics = topicsFor(grade, subject)
      expect(topics.length > 0, `${grade} ${subject}`).toBe(subjectsFor(grade).includes(subject))
      expect(new Set(topics).size).toBe(topics.length)
      expect(topics.every((topic) => topic.length <= MAX_TOPIC_LENGTH)).toBe(true)
    }
  }
})

it('labels every demo sample with a real syllabus topic', () => {
  for (const subject of SUBJECTS) {
    expect(topicsFor(SAMPLES[subject].grade, subject)).toContain(SAMPLES[subject].topic)
  }
})

it('has starter presets that demo mode can follow exactly', () => {
  for (const { request } of PRESETS) {
    expect(worksheetRequestSchema.safeParse(request).error).toBeUndefined()
    const sample = getSample(request)
    expect(sample.details).toEqual(request)
    expect(refineSample(sample.worksheet, request, 'Make Q3 harder').note).toMatch(/Swapped/)
  }
})
