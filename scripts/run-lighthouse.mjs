import { existsSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const playwrightCache = join(homedir(), 'Library/Caches/ms-playwright')
const playwrightChromes = existsSync(playwrightCache)
    ? readdirSync(playwrightCache)
        .filter(name => name.startsWith('chromium-'))
        .map(name => join(playwrightCache, name, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'))
    : []

const candidates = [
    process.env.CHROME_PATH,
    ...playwrightChromes,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
].filter(Boolean)

const chromePath = candidates.find(path => existsSync(path))
const env = chromePath ? { ...process.env, CHROME_PATH: chromePath } : process.env
const result = spawnSync('lhci', ['autorun'], {
    env,
    stdio: 'inherit',
    shell: true,
})

process.exit(result.status ?? 1)
