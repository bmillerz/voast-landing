import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'

export default defineConfig({
  site: 'https://bmillerz.github.io',
  base: '/voast-landing/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
})
