import { generateWithGemini } from '../server/gemini.js'
import { GenerationError, postEndpoint } from '../server/http.js'
import { getSample } from '../server/samples/index.js'
import { worksheetRequestSchema } from '../shared/worksheet.js'

/** POST a WorksheetRequest. Add `sample: true` to get a prepared worksheet on purpose. */
export default postEndpoint(async (body) => {
  const parsed = worksheetRequestSchema.safeParse(body)
  if (!parsed.success) {
    throw new GenerationError('invalid_request', 'Some worksheet details are missing or not valid. Check the form and try again.')
  }

  const apiKey = process.env.GEMINI_API_KEY
  const wantsSample = (body as { sample?: unknown }).sample === true
  if (!apiKey || wantsSample) return { source: 'sample', ...getSample(parsed.data) }

  return { source: 'generated', details: parsed.data, worksheet: await generateWithGemini(parsed.data, apiKey) }
})
