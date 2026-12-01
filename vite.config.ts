import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { renderSections } from './src/sections/index.ts'

/**
 * Swaps each `<!-- @section name [page] -->` marker in index.html and story.html for the markup
 * rendered from src/sections, so the prices, hours and address ship as plain HTML that search
 * engines (and people on a slow phone) can read without any JavaScript. Vite restarts the dev
 * server by itself when anything this config imports (src/data, src/sections, src/lib) changes.
 */
function staticSections(): Plugin {
  return {
    name: 'lulus:static-sections',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => renderSections(html),
    },
  }
}

/** Absolute path of a page next to this file. */
const page = (file: string) => decodeURIComponent(new URL(file, import.meta.url).pathname)

export default defineConfig({
  plugins: [staticSections(), tailwindcss()],
  build: {
    rollupOptions: {
      // Two pages: the home page (prices, work, booking, visit) and /story.
      input: { main: page('./index.html'), story: page('./story.html') },
    },
  },
})
