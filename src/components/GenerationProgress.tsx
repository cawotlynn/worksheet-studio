import { useEffect, useState } from 'react'
import type { WorksheetRequest } from '../../shared/worksheet'
import { estimateProgress, expectedDuration, FILL_MS, progressStage } from '../lib/progress'

const TICK_MS = 200

export interface GenerationJob {
  details: WorksheetRequest
  /** True when a prepared sample was asked for, even if AI is available. */
  sample: boolean
  startedAt: number
  /** True once the reply has arrived. */
  done: boolean
}

export function GenerationProgress({ job, demo }: { job: GenerationJob; demo: boolean }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (job.done) return
    const timer = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(timer)
  }, [job.done])

  const elapsed = now - job.startedAt
  const expected = expectedDuration(job.details, demo)
  const progress = job.done ? 100 : estimateProgress(elapsed, expected)

  return (
    <div className="mx-auto mb-5 max-w-[210mm] rounded-2xl border-2 border-ink bg-white p-5 shadow-pop print:hidden">
      <div aria-live="polite">
        <p className="font-display text-lg font-semibold">{progressStage(progress, job.details.language)}</p>
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{caption(demo, elapsed > expected * 1.5)}</p>
      </div>
      <div
        role="progressbar"
        aria-label="Worksheet progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mt-4 h-4 overflow-hidden rounded-full border-2 border-ink bg-primary-tint"
      >
        <div
          className="h-full origin-left bg-primary transition-transform motion-reduce:transition-none"
          style={{
            transform: `scaleX(${progress / 100})`,
            transitionDuration: `${job.done ? FILL_MS : TICK_MS}ms`,
            transitionTimingFunction: job.done ? 'ease-out' : 'linear',
          }}
        />
      </div>
    </div>
  )
}

function caption(demo: boolean, slow: boolean): string {
  if (slow) return 'Still working. Long or bilingual worksheets can take a few minutes.'
  if (demo) return 'Preparing a sample worksheet. This only takes a moment.'
  return 'Generating with AI — usually takes 20–40 seconds, or longer for more questions.'
}
