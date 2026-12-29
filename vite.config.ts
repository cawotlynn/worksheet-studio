import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Serves the api folder during `npm run dev`, so local development does not
 * need the Vercel CLI. In production Vercel runs the same files as functions.
 */
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, 'GEMINI_')
      for (const [key, value] of Object.entries(env)) process.env[key] ??= value

      server.middlewares.use('/api', async (req, res, next) => {
        const name = /^\/(generate|refine|status)(?:\?.*)?$/.exec(req.url ?? '')?.[1]
        if (!name) return next()
        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)

          const { default: handler } = (await server.ssrLoadModule(`/api/${name}.ts`)) as {
            default: { fetch: (request: Request) => Promise<Response> }
          }
          const hasBody = req.method !== 'GET' && req.method !== 'HEAD'
          const response = await handler.fetch(
            new Request(`http://localhost/api/${name}`, {
              method: req.method,
              headers: { 'content-type': req.headers['content-type'] ?? 'application/json' },
              body: hasBody ? Buffer.concat(chunks) : undefined,
            }),
          )
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(await response.text())
        } catch (error) {
          server.config.logger.error(String(error))
          res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), localApi()] })
