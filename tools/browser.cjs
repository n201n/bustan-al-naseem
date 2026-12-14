// Optional end-to-end check of the actual distribution with no network.
const assert = require('node:assert/strict')
const { chromium, devices } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const src = pathToFileURL(path.resolve('The Grand Conservatory.html')).href

async function check(browser, phone) {
  const page = await browser.newPage(phone
    ? { ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }
    : { viewport: { width: 1440, height: 810 } })
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  await page.route(/^https?:/, route => {
    errors.push('Unexpected request for ' + new URL(route.request().url()).origin)
    return route.abort()
  })
  await page.addInitScript(() => {
    for (const key of ['requestPointerLock', 'requestFullscreen', 'webkitRequestFullscreen']) {
      Object.defineProperty(Element.prototype, key, { value: undefined })
    }
  })
  try {
    await page.goto(src)
    await page.waitForSelector('body.entered', { timeout: 60000 })
    await page.waitForFunction(() => !document.getElementById('loading'))
    assert.equal(await page.locator('.stick:visible').count(), phone ? 2 : 0)
    assert.ok(await page.evaluate(() => {
      const canvas = document.querySelector('#view')
      return canvas.width > 0 && canvas.height > 0 && !canvas.getContext('webgl2').isContextLost()
    }))
    if (phone) await page.locator('#help').tap()
    else await page.keyboard.press('h')
    await page.waitForSelector('#guide[open]')
    await page.locator('#mixerTab').click()
    await page.locator('#mixerPage').waitFor({ state: 'visible' })
    await page.locator('#exploreTab').click()
    await page.selectOption('#places', '7')
    await page.waitForSelector('#guide', { state: 'hidden' })
    await page.waitForFunction(() => !document.getElementById('curtain').classList.contains('show'))
    await page.waitForTimeout(550)
    assert.deepEqual(errors, [])
    console.log(phone ? 'Phone layout and two touch pads passed.' : 'Desktop and keyboard menu passed.')
  } finally {
    await page.close()
  }
}
async function main() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--mute-audio'] })
  try {
    await check(browser, false)
    await check(browser, true)
  } finally {
    await browser.close()
  }
}
main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
