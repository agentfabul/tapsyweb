import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Live site address used in index.html (canonical, Open Graph, JSON-LD).
// Override with VITE_SITE_URL in .env or in your host's environment variables.
const DEFAULT_SITE_URL = 'https://tapsy-ochre.vercel.app'

function siteUrl(url: string): Plugin {
  return {
    name: 'tapsy-site-url',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%VITE_SITE_URL%', url),
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  const url = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
  return {
    plugins: [siteUrl(url), react(), tailwindcss()],
  }
})
