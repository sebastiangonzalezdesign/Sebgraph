import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const puppeteer = require('react-snap/node_modules/puppeteer')
const puppeteerPackage = require('react-snap/node_modules/puppeteer/package.json')
const reactSnapPackage = require('react-snap/package.json')

const executablePath =
    process.env.PUPPETEER_EXECUTABLE_PATH || puppeteer.executablePath()

console.log('PRERENDER_DIAGNOSTICS_START')
console.log(`node=${process.version}`)
console.log(`platform=${process.platform}`)
console.log(`arch=${process.arch}`)
console.log(`puppeteer=${puppeteerPackage.version}`)
console.log(`reactSnap=${reactSnapPackage.version}`)
console.log(`chromiumExecutable=${executablePath}`)
console.log(`chromiumExecutableExists=${fs.existsSync(executablePath)}`)

const relevantEnvironmentVariables = [
    'PUPPETEER_EXECUTABLE_PATH',
    'PUPPETEER_SKIP_CHROMIUM_DOWNLOAD',
    'PUPPETEER_DOWNLOAD_HOST',
    'NPM_CONFIG_PUPPETEER_SKIP_CHROMIUM_DOWNLOAD',
    'npm_config_puppeteer_skip_chromium_download',
]

for (const name of relevantEnvironmentVariables) {
    if (process.env[name] !== undefined) {
        console.log(`${name}=set`)
    }
}

const args = [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
]

let browser

try {
    browser = await puppeteer.launch({
        headless: true,
        executablePath,
        args,
        handleSIGINT: false,
    })

    const page = await browser.newPage()
    await page.goto('about:blank')
    console.log('PUPPETEER_LAUNCH_SUCCESS')
} catch (error) {
    console.error('PUPPETEER_LAUNCH_FAILED')
    console.error(error && error.stack ? error.stack : String(error))
    process.exitCode = 1
} finally {
    if (browser) {
        await browser.close().catch((error) => {
            console.error('PUPPETEER_BROWSER_CLOSE_FAILED')
            console.error(error && error.stack ? error.stack : String(error))
        })
    }
}
