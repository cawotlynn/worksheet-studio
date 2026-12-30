import type { LanguageMode, WorksheetRequest } from '../../shared/worksheet'

/** Progress is an estimate, so it never passes this until the reply arrives. */
export const PROGRESS_CEILING = 90
/** Time for the bar to fill after the reply arrives, then rest before the worksheet appears. */
export const FILL_MS = 300
export const REST_MS = 300

/** Rough time for a worksheet, based on real runs of 6 questions taking 20 to 40 seconds. */
export function expectedDuration({ questionCount, language }: WorksheetRequest, demo: boolean): number {
  if (demo) return 1_500
  return (12_000 + questionCount * 2_000) * (language === 'bilingual' ? 1.4 : 1)
}

/** Rises quickly at first, then slows as it nears the ceiling. */
export function estimateProgress(elapsedMs: number, expectedMs: number): number {
  return PROGRESS_CEILING * (1 - Math.exp((-2.5 * Math.max(0, elapsedMs)) / expectedMs))
}

export function progressStage(progress: number, language: LanguageMode): string {
  if (progress < 25) return 'Understanding your topic & syllabus…'
  if (progress < 55) return 'Drafting questions & instructions…'
  if (progress < 80) return language === 'en' ? 'Polishing worksheet layout…' : 'Formatting bilingual content…'
  return 'Finalizing A4 print layout…'
}

/** Rejects if the request is cancelled while waiting. */
export function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason)
    const cancel = () => {
      clearTimeout(timer)
      reject(signal.reason)
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', cancel)
      resolve()
    }, ms)
    signal.addEventListener('abort', cancel, { once: true })
  })
}
