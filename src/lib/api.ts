import type {
  GenerateErrorResponse,
  GenerateResponse,
  RefineRequest,
  StatusResponse,
  WorksheetRequest,
} from '../../shared/worksheet'

/** Error whose message is safe to show to the tutor. */
export class RequestError extends Error {}

async function post(path: string, payload: unknown, signal: AbortSignal): Promise<GenerateResponse> {
  let response: Response
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    })
  } catch (error) {
    if (signal.aborted) throw error
    throw new RequestError('Could not reach the server. Check your internet connection and try again.')
  }

  const body = (await response.json().catch(() => null)) as GenerateResponse | GenerateErrorResponse | null
  if (response.ok && body && 'worksheet' in body) return body
  // The Vercel firewall limits requests per visitor, and its reply has no message of ours.
  const fallback = response.status === 429
    ? 'You have made several requests in a short time. Please wait about 10 minutes and try again.'
    : 'The worksheet could not be created. Please try again.'
  const ownError = body && 'error' in body && response.headers.get('x-vercel-mitigated') === null ? body.error : null
  throw new RequestError(ownError?.message || fallback)
}

export function requestWorksheet(details: WorksheetRequest, sample: boolean, signal: AbortSignal) {
  return post('/api/generate', { ...details, sample }, signal)
}

export function requestRefinement(request: RefineRequest, signal: AbortSignal) {
  return post('/api/refine', request, signal)
}

/** Returns null when the status cannot be read, so the page never claims a mode it is unsure of. */
export async function fetchLiveStatus(): Promise<boolean | null> {
  try {
    const response = await fetch('/api/status')
    const body = (await response.json()) as StatusResponse
    return response.ok ? body.live : null
  } catch {
    return null
  }
}
