import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const root = path.dirname(fileURLToPath(import.meta.url))

/** Old Xueqiu mirror paths must 404 — not SPA-fallback to index.html. */
function refuseRetiredMirrors(): Plugin {
  const refuse = (url: string) => {
    const pathOnly = url.split('?')[0] ?? url
    return (
      pathOnly === '/articles.md' ||
      pathOnly === '/shorts.md' ||
      pathOnly.startsWith('/md/') ||
      /^\/md$/.test(pathOnly)
    )
  }
  const middleware = (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b: string) => void }, next: () => void) => {
    if (req.url && refuse(req.url)) {
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end('Not Found')
      return
    }
    next()
  }
  return {
    name: 'refuse-retired-mirrors',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), refuseRetiredMirrors()],
  resolve: {
    alias: {
      '@': path.resolve(root, './src'),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
})
