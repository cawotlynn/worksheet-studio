import { useEffect, useState } from 'react'
import { SUBJECTS, type Subject } from '../../shared/syllabus'
import type { GenerateResponse } from '../../shared/worksheet'
import {
  deleteWorksheet,
  filterWorksheets,
  libraryAvailable,
  LibraryError,
  listWorksheets,
  openWorksheet,
  type SavedWorksheet,
} from '../lib/library'

interface Props {
  onOpen: (response: GenerateResponse, id: string) => void
  onDeleted: (id: string) => void
  onCreate: () => void
}

const SUBJECT_COLOURS = ['bg-yellow', 'bg-cyan', 'bg-pink', 'bg-primary-soft']

const dateFormat = new Intl.DateTimeFormat('en-MY', { day: 'numeric', month: 'short', year: 'numeric' })

function messageFrom(cause: unknown): string {
  return cause instanceof LibraryError ? cause.message : 'Something went wrong. Please try again.'
}

export function Library({ onOpen, onDeleted, onCreate }: Props) {
  const [items, setItems] = useState<SavedWorksheet[] | null>(null)
  const [search, setSearch] = useState('')
  const [subject, setSubject] = useState<Subject | ''>('')
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [confirmingId, setConfirmingId] = useState<string | null>(null)
  const [loadCount, setLoadCount] = useState(0)

  useEffect(() => {
    if (!libraryAvailable) return
    let current = true
    listWorksheets().then(
      (loaded) => current && setItems(loaded),
      (cause) => current && setError(messageFrom(cause)),
    )
    return () => {
      current = false
    }
  }, [loadCount])

  async function run(item: SavedWorksheet, action: () => Promise<void>) {
    setBusyId(item.id)
    setError(null)
    try {
      await action()
    } catch (cause) {
      setError(messageFrom(cause))
    } finally {
      setBusyId(null)
      setConfirmingId(null)
    }
  }

  const open = (item: SavedWorksheet) => run(item, async () => onOpen(await openWorksheet(item), item.id))
  const remove = (item: SavedWorksheet) =>
    run(item, async () => {
      await deleteWorksheet(item)
      setItems((all) => all?.filter(({ id }) => id !== item.id) ?? null)
      onDeleted(item.id)
    })

  const visible = filterWorksheets(items ?? [], search, subject)

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
      <h1 className="font-display text-4xl font-semibold">Library</h1>

      {error && (
        <div role="alert" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-white p-4 shadow-pop text-sm">
          <p className="font-medium">{error}</p>
          {!items && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setError(null)
                setLoadCount((count) => count + 1)
              }}
            >
              Try again
            </button>
          )}
        </div>
      )}

      {!libraryAvailable ? (
        <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">
          Saving is not connected on this site yet. You can still create, print and download worksheets.
        </p>
      ) : !items ? (
        !error && <p role="status" className="mt-3 text-muted">Loading your worksheets…</p>
      ) : items.length === 0 ? (
        <div className="mt-3">
          <p className="max-w-[60ch] leading-relaxed text-muted">
            Nothing saved yet. Create a worksheet and choose “Save to Library” to keep it here. Saved worksheets stay with
            this browser.
          </p>
          <button type="button" className="btn btn-primary mt-5" onClick={onCreate}>Create a worksheet</button>
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_14rem]">
            <div>
              <label htmlFor="library-search" className="field-label">Search</label>
              <input
                id="library-search"
                type="search"
                className="field placeholder:text-muted"
                placeholder="Title or topic"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="library-subject" className="field-label">Subject</label>
              <select id="library-subject" className="field" value={subject} onChange={(e) => setSubject(e.target.value as Subject | '')}>
                <option value="">All subjects</option>
                {SUBJECTS.map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>
          </div>

          <p role="status" className="mt-6 text-sm text-muted">
            {visible.length === 0
              ? 'No worksheets match your search.'
              : `${visible.length} ${visible.length === 1 ? 'worksheet' : 'worksheets'}`}
          </p>

          <ul className="mt-3 space-y-4 empty:hidden">
            {visible.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border-2 border-ink bg-white p-5 shadow-pop">
                <div className="min-w-0 flex-1 basis-72">
                  <span className={`badge mb-2 ${SUBJECT_COLOURS[SUBJECTS.indexOf(item.subject) % SUBJECT_COLOURS.length]}`}>{item.subject}</span>
                  <button
                    type="button"
                    className="block text-left font-display text-xl leading-snug font-medium wrap-anywhere underline-offset-4 hover:text-primary hover:underline"
                    disabled={busyId !== null}
                    onClick={() => open(item)}
                  >
                    {item.title}
                  </button>
                  <p className="mt-1 text-sm leading-relaxed text-muted wrap-anywhere">
                    {item.grade}. {item.topic}. {item.difficulty}, {item.question_count} {item.question_count === 1 ? 'question' : 'questions'}.{' '}
                    Saved {dateFormat.format(new Date(item.created_at))}.
                  </p>
                </div>
                {confirmingId === item.id ? (
                  <div className="flex gap-2">
                    <button type="button" autoFocus className="btn btn-secondary" disabled={busyId !== null} onClick={() => setConfirmingId(null)}>
                      Keep
                    </button>
                    <button type="button" className="btn btn-primary" disabled={busyId !== null} onClick={() => remove(item)}>
                      {busyId === item.id ? 'Deleting…' : 'Delete permanently'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    aria-label={`Delete ${item.title}`}
                    disabled={busyId !== null}
                    onClick={() => setConfirmingId(item.id)}
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  )
}
