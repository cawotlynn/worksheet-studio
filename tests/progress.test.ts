import { describe, expect, it } from 'vitest'
import { DEFAULT_REQUEST } from '../src/lib/presets'
import { estimateProgress, expectedDuration, PROGRESS_CEILING, progressStage, wait } from '../src/lib/progress'

describe('generation progress', () => {
  it('starts at 0, always rises, slows down and never passes the ceiling', () => {
    const points = Array.from({ length: 11 }, (_, i) => estimateProgress(i * 3_000, 30_000))
    const steps = points.slice(1).map((point, i) => point - points[i])
    expect(points[0]).toBe(0)
    steps.forEach((step, i) => {
      expect(step).toBeGreaterThan(0)
      if (i > 0) expect(step).toBeLessThan(steps[i - 1])
    })
    expect(points.at(-1)).toBeGreaterThan(80)
    expect(estimateProgress(3_600_000, 30_000)).toBeLessThanOrEqual(PROGRESS_CEILING)
  })

  it('stays at 0 if the clock moves backwards', () => {
    expect(estimateProgress(-5_000, 30_000)).toBe(0)
  })

  it('expects longer waits for more questions and bilingual sheets, and short ones for samples', () => {
    const base = expectedDuration(DEFAULT_REQUEST, false)
    expect(expectedDuration({ ...DEFAULT_REQUEST, questionCount: 30 }, false)).toBeGreaterThan(base)
    expect(expectedDuration({ ...DEFAULT_REQUEST, language: 'bilingual' }, false)).toBeGreaterThan(base)
    expect(expectedDuration(DEFAULT_REQUEST, true)).toBeLessThan(base)
  })

  it('mentions bilingual content only when Chinese is used', () => {
    expect(progressStage(60, 'en')).toBe('Polishing worksheet layout…')
    expect(progressStage(60, 'zh')).toBe('Formatting bilingual content…')
    expect(progressStage(60, 'bilingual')).toBe('Formatting bilingual content…')
  })

  it('stops waiting when the request is cancelled', async () => {
    const controller = new AbortController()
    const waiting = wait(60_000, controller.signal)
    controller.abort()
    await expect(waiting).rejects.toThrow()
    await expect(wait(1, controller.signal)).rejects.toThrow()
    await expect(wait(1, new AbortController().signal)).resolves.toBeUndefined()
  })
})
