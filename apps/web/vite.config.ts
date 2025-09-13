import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const r = (p: string) => path.resolve(__dirname, p)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@demo/domain-sdk': r('../../packages/domain-sdk/src'),
      '@demo/feature-alerts': r('../../packages/feature-alerts/src'),
      '@demo/feature-dashboard': r('../../packages/feature-dashboard/src'),
    }
  }
})
