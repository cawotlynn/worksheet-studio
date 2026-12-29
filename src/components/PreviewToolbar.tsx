export type SaveState =
  | { status: 'unsaved' | 'saving' }
  | { status: 'saved'; id: string }
  | { status: 'failed'; message: string }

const SAVE_LABELS: Record<SaveState['status'], string> = {
  unsaved: 'Save to Library',
  saving: 'Saving…',
  saved: 'Saved to Library',
  failed: 'Save to Library',
}

interface Props {
  showAnswers: boolean
  save: SaveState
  canSave: boolean
  busy: boolean
  onShowAnswersChange: (show: boolean) => void
  onSave: () => void
}

/** Waits for the Chinese font, which downloads in pieces as characters are used. */
async function printSheet() {
  await document.fonts.ready
  window.print()
}

export function PreviewToolbar({ showAnswers, save, canSave, busy, onShowAnswersChange, onSave }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={showAnswers}
          onChange={(event) => onShowAnswersChange(event.target.checked)}
        />
        <span
          aria-hidden="true"
          className="h-7 w-12 rounded-full border-2 border-ink bg-white p-0.5 transition-colors peer-checked:bg-primary-bright peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-bright peer-checked:*:translate-x-5"
        >
          <span className="block size-5 rounded-full border-2 border-ink bg-white transition-transform motion-reduce:transition-none" />
        </span>
        Show Answer Key
      </label>
      <div className="flex flex-wrap gap-2">
        {canSave && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy || save.status === 'saving' || save.status === 'saved'}
            onClick={onSave}
          >
            {SAVE_LABELS[save.status]}
          </button>
        )}
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={printSheet}>Print / Save PDF</button>
      </div>
    </div>
  )
}
