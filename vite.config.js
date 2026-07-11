import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Project site: https://alasdairking.github.io/Lords-of-Midnight-MMORPG/
  base: process.env.GITHUB_PAGES === 'true' ? '/Lords-of-Midnight-MMORPG/' : '/',
  plugins: [react()],
})
