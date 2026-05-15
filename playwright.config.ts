import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    retries: process.env.CI ? 2 : 0,
    reporter: 'list',
    use: {
        baseURL: 'http://127.0.0.1:3000',
        trace: 'on-first-retry',
    },
    webServer: [
        {
            command: 'node tests/e2e/mock-api.mjs',
            url: 'http://127.0.0.1:8080/ping',
            reuseExistingServer: !process.env.CI,
            stdout: 'pipe',
            stderr: 'pipe',
        },
        {
            command: 'npm run dev -- --hostname 127.0.0.1 --port 3000',
            url: 'http://127.0.0.1:3000/en',
            reuseExistingServer: !process.env.CI,
            env: {
                NEXT_PUBLIC_API_URL: 'http://127.0.0.1:8080',
            },
            stdout: 'pipe',
            stderr: 'pipe',
        },
    ],
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        { name: 'mobile', use: { ...devices['Pixel 7'] } },
    ],
})
