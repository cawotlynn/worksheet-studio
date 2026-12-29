import type { GenerateErrorCode, GenerateErrorResponse, GenerateResponse } from '../shared/worksheet.js'

export class GenerationError extends Error {
  constructor(readonly code: GenerateErrorCode, message: string) {
    super(message)
  }
}

const STATUS: Record<GenerateErrorCode, number> = {
  invalid_request: 400,
  rate_limited: 429,
  bad_output: 502,
  provider_error: 502,
  timeout: 504,
}

export function fail(code: GenerateErrorCode, message: string, status = STATUS[code]): Response {
  return Response.json({ error: { code, message } } satisfies GenerateErrorResponse, { status })
}

/** Largest body accepted: a bilingual worksheet with 30 questions is about 40 KB. */
const MAX_BODY_LENGTH = 200_000

/** Wraps a POST endpoint: reads JSON, runs it, and turns errors into safe messages. */
export function postEndpoint(run: (body: unknown) => Promise<GenerateResponse>) {
  return {
    async fetch(request: Request): Promise<Response> {
      if (request.method !== 'POST') return fail('invalid_request', 'Use POST.', 405)
      try {
        const raw = await request.text()
        if (raw.length > MAX_BODY_LENGTH) return fail('invalid_request', 'This worksheet is too large.', 413)
        return Response.json(await run(parseJson(raw)))
      } catch (error) {
        if (error instanceof GenerationError) return fail(error.code, error.message)
        console.error(error)
        return fail('provider_error', 'Something went wrong while writing the worksheet. Please try again.', 500)
      }
    },
  }
}

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}
