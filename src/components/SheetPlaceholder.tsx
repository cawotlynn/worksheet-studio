import { useEffect, useState } from 'react'
import type { WorksheetRequest } from '../../shared/worksheet'
import { PRESETS } from '../lib/presets'
import { HeroDoodle, StarterDoodle } from './Doodles'

const STICKERS = [
  'bg-yellow -rotate-1',
  'bg-cyan rotate-1',
  'bg-pink -rotate-1',
]

/** Moves to the form, showing the focus ring so it is clear where to start. */
function goToForm() {
  document.getElementById('worksheet-form')?.scrollIntoView({ block: 'start' })
  document.getElementById('first-topic')?.focus({ preventScroll: true, focusVisible: true } as FocusOptions)
}

export function EmptySheet({ onPreset }: { onPreset: (request: WorksheetRequest) => void }) {
  return (
    <div className="@container mx-auto max-w-4xl lg:py-6">
      <div className="grid items-center gap-8 @2xl:grid-cols-[1fr_18rem]">
        <div>
          <h2 className="font-display text-5xl leading-[1.05] font-bold text-balance @2xl:text-6xl">Build a worksheet in seconds</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
            Pick a grade and topics from the Malaysian syllabus. Get a printable handout with an answer key, in English, 中文 or both.
          </p>
          <button type="button" className="btn btn-primary mt-7 min-h-14 px-8 text-lg" onClick={goToForm}>Choose your topics</button>
        </div>
        <HeroDoodle className="w-full max-w-60 @max-2xl:hidden @2xl:max-w-none" />
      </div>

      <h3 className="mt-12 font-display text-2xl font-semibold">Or start with an example</h3>
      <div className="mt-5 grid gap-6 @2xl:grid-cols-3">
        {PRESETS.map((preset, index) => (
          <button
            key={preset.title}
            type="button"
            className={`flex flex-col rounded-3xl border-2 border-ink p-5 text-left shadow-sticker transition-[rotate,translate,box-shadow] duration-150 hover:translate-0.5 hover:rotate-0 hover:shadow-pop active:translate-[5px] active:shadow-none motion-reduce:transition-none ${STICKERS[index % STICKERS.length]}`}
            onClick={() => onPreset(preset.request)}
          >
            <StarterDoodle index={index} />
            <span className="mt-4 font-display text-2xl leading-tight font-semibold">{preset.title}</span>
            <span className="mt-2 mb-5 text-sm leading-relaxed">{preset.description}</span>
            <span className="mt-auto text-sm font-semibold underline underline-offset-4">Create this worksheet</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Bar({ className }: { className: string }) {
  return <div className={`rounded-full bg-primary-tint ${className}`} />
}

/** Mirrors the layout of the finished sheet, so nothing jumps when it arrives. */
export function LoadingSheet() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 12_000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      <p role="status" className="mx-auto mb-4 max-w-[210mm] text-sm text-muted">
        {slow ? 'Still writing. Long or bilingual worksheets can take a few minutes.' : 'Writing your worksheet and answer key…'}
      </p>
      <div aria-hidden="true" className="sheet min-h-[297mm]">
        <div className="animate-pulse motion-reduce:animate-none">
          <Bar className="h-4 w-36" />
          <Bar className="mt-3 h-9 w-3/5" />
          <div className="mt-8 grid grid-cols-[2fr_1fr] gap-x-8 gap-y-5">
            {[0, 1, 2, 3].map((line) => <Bar key={line} className="h-4" />)}
          </div>
          <div className="mt-9 border-t border-line pt-7">
            <Bar className="h-6 w-44" />
            <Bar className="mt-4 h-4 w-4/5" />
            <Bar className="mt-3 h-4 w-3/5" />
            <Bar className="mt-3 h-4 w-2/3" />
          </div>
          <div className="mt-9 border-t border-line pt-7">
            <Bar className="h-6 w-28" />
            {[0, 1, 2, 3].map((question) => (
              <div key={question} className="mt-7 grid grid-cols-[2.25rem_1fr]">
                <Bar className="h-4 w-4" />
                <div>
                  <Bar className="h-4 w-11/12" />
                  <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                    {[0, 1, 2, 3].map((option) => <Bar key={option} className="h-4 w-1/2" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
