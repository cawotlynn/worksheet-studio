import type { StatusResponse } from '../shared/worksheet.js'

/** Tells the page whether worksheets are generated live or come from demo samples. */
export default {
  fetch(): Response {
    return Response.json({ live: Boolean(process.env.GEMINI_API_KEY) } satisfies StatusResponse, {
      headers: { 'Cache-Control': 'no-store' },
    })
  },
}
