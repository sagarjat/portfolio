import { defineConfig } from '@playwright/test'

export default defineConfig({
  webServer: [
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5175 --strictPort',
      url: 'http://127.0.0.1:5175/',
      reuseExistingServer: true
    },
    {
      command: 'npm run preview -- --host 127.0.0.1 --port 4187 --strictPort --base /portfolio/',
      url: 'http://127.0.0.1:4187/portfolio/'
    }
  ]
})
