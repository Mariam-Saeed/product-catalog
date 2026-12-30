import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [
    {
      name: 'catalog-jsx',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('/src/app.js')) {
          return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } })
        }
      },
    },
    react(),
    tailwindcss(),
  ],
})
