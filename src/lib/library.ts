import { createClient } from '@supabase/supabase-js'
import { GRADES, type Grade, type Subject } from '../../shared/syllabus'
import {
  LANGUAGES,
  type Difficulty,
  type GenerateResponse,
  worksheetSchema,
} from '../../shared/worksheet'
import { z } from 'zod'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

/** Null when the site has no Supabase settings. The rest of the app still works. */
const supabase = url && publishableKey ? createClient(url, publishableKey) : null
export const libraryAvailable = supabase !== null

/** A saved worksheet without its content, which is only fetched when it is opened. */
export interface SavedWorksheet {
  id: string
  title: string
  subject: Subject
  grade: Grade
  topic: string
  difficulty: Difficulty
  question_count: number
  created_at: string
}

/** Error whose message is safe to show to the tutor. */
export class LibraryError extends Error {}

function fail(message: string, cause: unknown): never {
  console.error(message, cause)
  throw new LibraryError(message)
}

function client() {
  return supabase ?? fail('The library is not connected on this site.', 'Missing VITE_SUPABASE_* settings')
}

/** Saved next to the worksheet JSON. Rows from before languages were added have none. */
const settingsSchema = z.object({ language: z.enum(LANGUAGES), topics: z.array(z.string()).min(1) })

/** Rows saved before the syllabus update may still say "Secondary 1". */
function toGrade(saved: string): Grade {
  const grade = saved.replace('Secondary', 'Form')
  return GRADES.find((known) => known === grade) ?? 'Primary 1'
}

/** Postgres code for a failed check constraint. */
const CHECK_VIOLATION = '23514'

let signingIn: Promise<void> | null = null

/** Visitors get an anonymous account on their first save, so merely browsing creates none. */
function ensureSignedIn(): Promise<void> {
  signingIn ??= signIn().finally(() => {
    signingIn = null
  })
  return signingIn
}

async function signIn() {
  const { data } = await client().auth.getSession()
  if (data.session) return
  const { error } = await client().auth.signInAnonymously()
  if (error?.code === 'anonymous_provider_disabled') {
    fail('Saving is not switched on for this site yet.', 'Turn on anonymous sign-ins in Supabase > Authentication.')
  }
  if (error) fail('Could not connect to your library. Please try again.', error)
}

/** Returns the id of the saved row. The database fills in the owner. Student notes are left out on purpose. */
export async function saveWorksheet({ worksheet, details, source }: GenerateResponse): Promise<string> {
  await ensureSignedIn()
  const { data, error } = await client()
    .from('worksheets')
    .insert({
      title: worksheet.title,
      subject: details.subject,
      grade: details.grade,
      topic: details.topics.join('; '),
      difficulty: details.difficulty,
      question_count: worksheet.questions.length,
      source,
      content: { ...worksheet, settings: { language: details.language, topics: details.topics } },
    })
    .select('id')
    .single()
  if (error?.code === CHECK_VIOLATION) {
    console.error('Run supabase/migrations/002_syllabus_update.sql in the Supabase SQL Editor.')
    fail('The library needs a database update before it can save this worksheet.', error)
  }
  if (error) fail('The worksheet could not be saved. Please try again.', error)
  return data.id as string
}

/** Newest first. Supabase returns at most 1,000 rows per request by default. */
export async function listWorksheets(): Promise<SavedWorksheet[]> {
  const { data: auth } = await client().auth.getSession()
  if (!auth.session) return []
  const { data, error } = await client()
    .from('worksheets')
    .select('id, title, subject, grade, topic, difficulty, question_count, created_at')
    .order('created_at', { ascending: false })
  if (error) fail('Your library could not be loaded. Please try again.', error)
  return data.map((row) => ({ ...row, grade: toGrade(row.grade) })) as SavedWorksheet[]
}

export async function openWorksheet(item: SavedWorksheet): Promise<GenerateResponse> {
  const { data, error } = await client().from('worksheets').select('content, source').eq('id', item.id).single()
  if (error) fail(`“${item.title}” could not be opened. Please try again.`, error)
  const parsed = worksheetSchema.safeParse(data.content)
  if (!parsed.success) fail(`“${item.title}” is damaged and cannot be opened.`, parsed.error)
  const settings = settingsSchema.safeParse((data.content as { settings?: unknown }).settings).data
  return {
    source: data.source as GenerateResponse['source'],
    details: {
      subject: item.subject,
      grade: item.grade,
      topics: settings?.topics ?? [item.topic],
      language: settings?.language ?? 'en',
      difficulty: item.difficulty,
      questionCount: item.question_count,
    },
    worksheet: parsed.data,
  }
}

export async function deleteWorksheet(item: SavedWorksheet): Promise<void> {
  const { error } = await client().from('worksheets').delete().eq('id', item.id)
  if (error) fail(`“${item.title}” could not be deleted. Please try again.`, error)
}

/** Every word must appear in the title or topic, in any order. */
export function filterWorksheets(items: SavedWorksheet[], search: string, subject: Subject | ''): SavedWorksheet[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  return items.filter((item) => {
    const text = `${item.title} ${item.topic}`.toLowerCase()
    return (!subject || item.subject === subject) && words.every((word) => text.includes(word))
  })
}
