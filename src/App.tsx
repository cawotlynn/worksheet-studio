import { useEffect, useRef, useState } from 'react'
import type { GenerateResponse, WorksheetRequest } from '../shared/worksheet'
import type { GenerationJob } from './components/GenerationProgress'
import { GeneratorForm } from './components/GeneratorForm'
import { Header, type View } from './components/Header'
import { Library } from './components/Library'
import { PreviewToolbar, type SaveState } from './components/PreviewToolbar'
import { RefineBar } from './components/RefineBar'
import { EmptySheet, LoadingSheet } from './components/SheetPlaceholder'
import { WorksheetSheet } from './components/WorksheetSheet'
import { fetchLiveStatus, requestRefinement, RequestError, requestWorksheet } from './lib/api'
import { libraryAvailable, LibraryError, saveWorksheet } from './lib/library'
import { DEFAULT_REQUEST } from './lib/presets'
import { FILL_MS, REST_MS, wait } from './lib/progress'

const APP_TITLE = 'Lesson & Worksheet Studio'
const UNSAVED: SaveState = { status: 'unsaved' }

type Task = 'generating' | 'refining'
/** What was on screen before a refinement, so it can be undone. */
interface Snapshot {
  result: GenerateResponse
  save: SaveState
}

export function App() {
  const [view, setView] = useState<View>('create')
  const [live, setLive] = useState<boolean | null>(null)
  const [form, setForm] = useState<WorksheetRequest>(DEFAULT_REQUEST)
  const [result, setResult] = useState<GenerateResponse | null>(null)
  /** The request behind the sheet on screen, used to explain how a sample differs from it. */
  const [requested, setRequested] = useState<WorksheetRequest | null>(null)
  const [previous, setPrevious] = useState<Snapshot | null>(null)
  const [task, setTask] = useState<Task | null>(null)
  const [job, setJob] = useState<GenerationJob | null>(null)
  const [error, setError] = useState<{ message: string; retry: WorksheetRequest | null } | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [showAnswers, setShowAnswers] = useState(false)
  const [save, setSave] = useState<SaveState>(UNSAVED)
  const shown = useRef<GenerateResponse | null>(null)
  const pending = useRef<AbortController | null>(null)
  const previewRef = useRef<HTMLElement>(null)

  useEffect(() => {
    fetchLiveStatus().then(setLive)
    return () => pending.current?.abort()
  }, [])

  // Runs after the layout settles, because the welcome panel changes place on small screens.
  useEffect(() => {
    if (task === 'generating') previewRef.current?.scrollIntoView({ block: 'start' })
  }, [task])

  // Browsers use the page title as the suggested PDF file name.
  useEffect(() => {
    document.title = view === 'create' && result
      ? `${result.worksheet.title}${showAnswers ? ' (answer key)' : ''}`
      : APP_TITLE
  }, [view, result, showAnswers])

  function show(response: GenerateResponse, saveState: SaveState) {
    shown.current = response
    setResult(response)
    setSave(saveState)
  }

  /** Runs one request at a time. A newer request cancels the one before it. */
  async function run(kind: Task, retry: WorksheetRequest | null, action: (signal: AbortSignal) => Promise<void>): Promise<boolean> {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setTask(kind)
    setError(null)
    setNote(null)
    try {
      await action(controller.signal)
      return true
    } catch (cause) {
      if (!controller.signal.aborted) {
        setError({ message: cause instanceof RequestError ? cause.message : 'Something went wrong. Please try again.', retry })
      }
      return false
    } finally {
      if (pending.current === controller) setTask(null)
    }
  }

  function createWorksheet(details: WorksheetRequest, sample = false) {
    const started: GenerationJob = { details, sample, startedAt: Date.now(), done: false }
    setJob(started)
    return run('generating', details, async (signal) => {
      const response = await requestWorksheet(details, sample, signal)
      // Let the progress bar reach the end before the worksheet replaces it.
      setJob({ ...started, done: true })
      await wait(FILL_MS + REST_MS, signal)
      show(response, UNSAVED)
      setRequested(details)
      setPrevious(null)
      setShowAnswers(false)
    })
  }

  function refine(current: GenerateResponse, instruction: string) {
    return run('refining', null, async (signal) => {
      const { details, worksheet } = current
      const response = await requestRefinement({ details, worksheet, instruction }, signal)
      setNote(response.note ?? null)
      if (JSON.stringify(response.worksheet) === JSON.stringify(worksheet)) return
      setPrevious({ result: current, save })
      // Demo changes do not turn a generated worksheet into a sample.
      show(response.source === 'sample' ? { ...response, source: current.source } : response, UNSAVED)
    })
  }

  function undoRefine({ result: before, save: savedBefore }: Snapshot) {
    show(before, savedBefore)
    setPrevious(null)
    setNote('Change undone.')
  }

  async function saveToLibrary(response: GenerateResponse) {
    setSave({ status: 'saving' })
    let next: SaveState
    try {
      next = { status: 'saved', id: await saveWorksheet(response) }
    } catch (cause) {
      next = {
        status: 'failed',
        message: cause instanceof LibraryError ? cause.message : 'The worksheet could not be saved. Please try again.',
      }
    }
    // A different worksheet may have been opened while this one was saving.
    if (shown.current === response) setSave(next)
  }

  function openSaved(response: GenerateResponse, id: string) {
    pending.current?.abort()
    setError(null)
    setNote(null)
    setRequested(null)
    setPrevious(null)
    setShowAnswers(false)
    show(response, { status: 'saved', id })
    setView('create')
    window.scrollTo(0, 0)
  }

  function handleDeleted(id: string) {
    // The open worksheet can be saved again once its library copy is gone.
    const release = (state: SaveState) => (state.status === 'saved' && state.id === id ? UNSAVED : state)
    setSave(release)
    setPrevious((snapshot) => snapshot && { ...snapshot, save: release(snapshot.save) })
  }

  const welcome = !result && !error && task === null

  return (
    <>
      <Header title={APP_TITLE} view={view} live={live} onViewChange={setView} />

      {view === 'library' ? (
        <Library onOpen={openSaved} onDeleted={handleDeleted} onCreate={() => setView('create')} />
      ) : (
        <main className="flex flex-col lg:grid lg:grid-cols-[25rem_minmax(0,1fr)] print:block">
          <aside id="worksheet-form" className="scroll-mt-4 border-ink bg-white max-lg:border-y-2 lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:border-r-2 print:hidden">
            <GeneratorForm value={form} busy={task === 'generating'} onChange={setForm} onSubmit={createWorksheet} />
          </aside>

          <section
            ref={previewRef}
            aria-label="Worksheet preview"
            // Not set while generating, because it can silence the progress messages inside.
            aria-busy={task === 'refining'}
            className={`min-w-0 scroll-mt-16 px-4 py-6 sm:px-8 sm:py-8 lg:min-h-[calc(100dvh-4rem)] print:min-h-0 print:p-0 ${welcome ? 'max-lg:order-first' : ''}`}
          >
            {error && task === null && (
              <div role="alert" className="mx-auto mb-5 max-w-[210mm] rounded-2xl border-2 border-ink bg-white p-5 shadow-pop text-sm print:hidden">
                <p className="font-medium">{error.message}</p>
                {error.retry && <RetryButtons details={error.retry} onCreate={createWorksheet} />}
              </div>
            )}

            {task === 'generating' && job ? (
              <LoadingSheet key={job.startedAt} job={job} demo={job.sample || live === false} />
            ) : result ? (
              <>
                <div className="mx-auto mb-5 max-w-[210mm] space-y-3 print:hidden">
                  <PreviewToolbar
                    showAnswers={showAnswers}
                    save={save}
                    canSave={libraryAvailable}
                    busy={task === 'refining'}
                    onShowAnswersChange={setShowAnswers}
                    onSave={() => saveToLibrary(result)}
                  />
                  <RefineBar busy={task === 'refining'} onRefine={(instruction) => refine(result, instruction)} />
                  {save.status === 'failed' && <p role="alert" className="text-sm font-medium text-danger">{save.message}</p>}
                  <div role="status" className="space-y-2 text-sm leading-relaxed text-muted">
                    {(note || previous) && task === null && (
                      <p className="text-ink">
                        {note}{' '}
                        {previous && (
                          <button type="button" className="font-semibold text-primary underline underline-offset-4" onClick={() => undoRefine(previous)}>
                            Undo last change
                          </button>
                        )}
                      </p>
                    )}
                    {result.source === 'sample' && <p>{sampleNotice(result.details, requested)}</p>}
                  </div>
                </div>
                <div className={task === 'refining' ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
                  <WorksheetSheet worksheet={result.worksheet} details={result.details} showAnswers={showAnswers} />
                </div>
              </>
            ) : (
              welcome && (
                <EmptySheet
                  onPreset={(request) => {
                    setForm(request)
                    createWorksheet(request)
                  }}
                />
              )
            )}
          </section>
        </main>
      )}
    </>
  )
}

function RetryButtons({ details, onCreate }: {
  details: WorksheetRequest
  onCreate: (details: WorksheetRequest, sample?: boolean) => void
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-3">
      <button type="button" className="btn btn-primary" onClick={() => onCreate(details)}>Try again</button>
      <button type="button" className="btn btn-secondary" onClick={() => onCreate(details, true)}>Open a sample instead</button>
    </div>
  )
}

/** Says plainly that this is a sample, and which parts of the request it could not follow. */
function sampleNotice(details: WorksheetRequest, requested: WorksheetRequest | null): string {
  const about = `This is a prepared ${details.subject} sample for ${details.grade} on “${details.topics[0]}”.`
  if (!requested) return about
  const ignored: string[] = []
  if (requested.grade !== details.grade || requested.topics.join() !== details.topics.join()) ignored.push('your grade and topics')
  if (requested.questionCount > details.questionCount) ignored.push(`more than ${details.questionCount} questions`)
  if (requested.studentNotes?.trim()) ignored.push('your notes about the student')
  if (ignored.length === 0) return about
  const list = ignored.length > 1 ? `${ignored.slice(0, -1).join(', ')} or ${ignored.at(-1)}` : ignored[0]
  return `${about} Samples cannot follow ${list}. That needs AI Live.`
}
