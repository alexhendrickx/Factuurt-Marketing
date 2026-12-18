import { defineConfig, devices } from '@playwright/test'

const STUB = 'http://127.0.0.1:3199'

/**
 * The page is driven at 375, 768, 1024 and 1440 px (spec: docs/specs/site-redesign.md).
 * The demo form posts to the real /api/demo route; Resend points at a local stub and the
 * leads database is switched off, so no mail and no production data are touched.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  workers: 2,
  use: { baseURL: 'http://localhost:3100', ...devices['Desktop Chrome'] },
  webServer: [
    { command: 'node e2e/resend-stub.mjs', url: `${STUB}/`, reuseExistingServer: false },
    {
      command: 'npm run dev -- --port 3100',
      url: 'http://localhost:3100',
      reuseExistingServer: false,
      env: {
        RESEND_BASE_URL: STUB,
        RESEND_API_KEY: 're_e2e_stub',
        CONTACT_TO_EMAIL: 'demo-e2e@example.invalid',
        LEADS_SUPABASE_URL: '',
        LEADS_SUPABASE_SECRET_KEY: '',
      },
    },
  ],
})
