import { refineWithGemini } from '../server/gemini.js'
import { GenerationError, postEndpoint } from '../server/http.js'
import { refineSample } from '../server/samples/index.js'
import { refineRequestSchema } from '../shared/worksheet.js'

/** POST a RefineRequest: a worksheet and one change to make to it. */
export default postEndpoint(async (body) => {
  const parsed = refineRequestSchema.safeParse(body)
  if (!parsed.success) {
    throw new GenerationError('invalid_request', 'Describe the change you want in up to 300 characters.')
  }

  const { details, worksheet, instruction } = parsed.data
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return { source: 'sample', details, ...refineSample(worksheet, details, instruction) }

  const refined = await refineWithGemini(parsed.data, apiKey)
  return {
    source: 'generated',
    details: { ...details, questionCount: refined.questions.length },
    worksheet: refined,
    note: 'Worksheet updated.',
  }
})
