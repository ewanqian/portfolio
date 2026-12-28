// Read-only checks. No email is sent and external video playback is deliberately excluded.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const { chromium } = await import(process.env.QA_PLAYWRIGHT ? pathToFileURL(process.env.QA_PLAYWRIGHT).href : 'playwright')
const site = (process.env.QA_ORIGIN || 'http://127.0.0.1:4173').replace(/\/$/, '')
const copy = JSON.parse(readFileSync('content/invitations.json', 'utf8'))
const editions = ['zh','hk','en','ja','ko']
const languageLabels = ['简体中文','繁體中文','English','日本語','한국어']
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined, headless: true })
const errors = []
async function pageFor(width, locale, javaScriptEnabled = true) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, locale, javaScriptEnabled, reducedMotion: 'reduce' })
  page.setDefaultTimeout(12500)
  page.on('pageerror', e => errors.push(e.message))
  page.on('response', r => {
    if (r.url().startsWith(site + '/') && r.status() >= 400) errors.push([r.status(), r.url()])
  })
  return page
}
async function checkMail(page) {
  const urls = (await page.locator('a[href^="mailto:"][href*="subject="]').evaluateAll(as => as.map(a => a.href))).map(h => new URL(h))
  assert.equal(urls.length, 2)
  for (const url of urls) assert.equal(url.pathname, 'qianewan@gmail.com')
  const subjects = urls.map(u => u.searchParams.get('subject'))
  assert.ok(subjects.every(Boolean) && subjects[0] !== subjects[1])
  assert.match(subjects[1], /VIRTURA/)
}
async function checkImages(page, selector, count) {
  assert.equal(await page.locator(selector).count(), count)
  await page.locator(selector).evaluateAll(images => Promise.all(images.map(i => {
    i.loading = 'eager'
    return i.decode()
  })))
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0)
}
try {
  const fallback = await pageFor(390, 'en-US', false)
  const getText = async path => {
    const response = await fallback.request.get(site + path)
    assert.equal(response.status(), 200, path)
    return response.text()
  }
  const sitemap = await getText('/sitemap.xml')
  assert.match(sitemap, /<urlset\b/)
  for (const slug of editions) assert.ok(sitemap.includes('/works/invite/' + slug + '.html'))
  assert.ok(sitemap.includes('/works/field-studies-tokyo/'))
  const robots = await getText('/robots.txt')
  assert.ok(robots.includes('Sitemap: https://ewanqian.site/sitemap.xml'))
  assert.doesNotMatch(robots, /<html/i)
  await fallback.goto(site + '/')
  assert.equal(await fallback.locator('a[href="mailto:qianewan@gmail.com"]').count(), 1)
  await fallback.close()
  console.log('Discovery files and script-free homepage passed')
  for (const [slug, {lang}] of Object.entries(copy)) {
    const page = await pageFor(390, lang, false)
    const path = '/works/invite/' + slug + '.html'
    await page.goto(site + path)
    assert.equal(await page.locator('html').getAttribute('lang'), lang)
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://ewanqian.site' + path.replace('/tw.html','/hk.html'))
    assert.deepEqual(await page.locator('nav a[hreflang]').allTextContents(), languageLabels)
    assert.equal(await page.locator('a[href*="tw.html"]').count(), 0)
    await checkMail(page)
    await checkImages(page, 'main img', 3)
    await page.close()
    console.log(slug, 'no-script invitation passed')
  }
  for (const [width, locale] of [[390, 'en-US'], [1440, 'zh-CN']]) {
    const page = await pageFor(width, locale)
    await page.goto(site + '/')
    await page.locator('a[href$="/production#contact"]').first().click()
    await page.locator('#contact .commission-address').waitFor()
    assert.deepEqual(await page.locator('.commission-languages a').allTextContents(), languageLabels)
    await page.waitForTimeout(550)
    const y = (await page.locator('#contact').boundingBox()).y
    assert.ok(y >= -4 && y <= 400, String(y))
    await checkMail(page)
    await checkImages(page, '#field img', 2)
    await page.locator('a[href$="/production#field"]').first().click()
    await page.waitForTimeout(550)
    const field = (await page.locator('#field').boundingBox()).y
    assert.ok(field >= -4 && field <= 380, String(field))
    const names = ['chocolove', 'overground', 'underground']
    const anchors = await page.locator('.commission-index a[href*="onefive-semicolonc.html#"]').evaluateAll(as => as.map(a => a.hash.slice(1)))
    assert.deepEqual(anchors, names)
    await page.goto(site + '/works/onefive-semicolonc.html#overground')
    for (const [i, name] of names.entries()) {
      const section = await page.locator('#' + name).innerText()
      assert.match(section, [/ショコラブ/, /2023\.12\.21[\s\S]*Tokyo/, /2023\.11\.25[\s\S]*Osaka/][i])
    }
    await page.close()
    console.log(width, locale, 'homepage, contact, field scans and three credits passed')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
