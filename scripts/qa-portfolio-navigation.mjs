// Run against a local React production build. External assets and playback are out of scope.
import assert from 'node:assert/strict'
import fs from 'node:fs'
const projectCount = JSON.parse(fs.readFileSync('content/project-registry-2026-11.json')).projects.length
import { pathToFileURL } from 'node:url'
const { chromium } = await import(
  process.env.QA_PLAYWRIGHT ? pathToFileURL(process.env.QA_PLAYWRIGHT).href : 'playwright'
)
const origin = (process.env.QA_ORIGIN || 'http://127.0.0.1:4173').replace(/\/$/, '')
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined, headless: true })
const ids = ['works', 'previous-works', 'production', 'about', 'reading', 'artist-links']
try {
  for (const [width, height] of [
    [390, 844],
    [768, 900],
    [1440, 900],
    [1051, 800],
    [320, 720],
  ]) {
    for (const language of ['zh', 'en']) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: language === 'zh' ? 'reduce' : 'no-preference',
      })
      page.setDefaultTimeout(10000)
      await page.addInitScript((lang) => localStorage.setItem('portfolio-lang', lang), language)
      await page.route('**/*', (route) =>
        route
          .request()
          .url()
          .startsWith(origin + '/')
          ? route.continue()
          : route.abort(),
      )
      const runtimeErrors = []
      page.on('pageerror', (e) => runtimeErrors.push(e.message))
      await page.goto(origin)
      const nav = page.locator('.r05-section-nav')
      const toggle = page.locator('.r05-mobile-directory-toggle')
      const mobile = width <= 1050
      const masthead = page.locator('.topbar')
      assert.ok((await masthead.boundingBox()).height <= 63, 'Top bar height')
      assert.equal(await toggle.isVisible(), mobile)
      if (mobile) {
        await toggle.click()
        await page.keyboard.press('Escape')
        assert.equal(await nav.isVisible(), false)
        assert.ok(await toggle.evaluate((el) => document.activeElement === el))
        await page.locator('#menuToggle').click()
        await page.locator('#site-nav').waitFor({ state: 'visible' })
        await page.keyboard.press('Escape')
        assert.equal(await page.locator('#site-nav').isVisible(), false)
      }
      for (const [i, id] of ids.entries()) {
        if (mobile) await toggle.click()
        await nav.locator('button').nth(i).click()
        await page.waitForFunction((id) => document.activeElement.id === id, id)
        const rect = await page.locator('#' + id).boundingBox()
        assert.ok(rect.y >= 54 && rect.y < height, id + ' at ' + rect.y)
        assert.equal(await nav.isVisible(), !mobile)
      }
      assert.deepEqual(await page.locator('.r05-content > section[id]').evaluateAll(els => els.map(e => e.id)), ids)
      for (const id of ['live', 'studio', 'scan', 'advisory', 'space']) {
        await page.locator('.practice-index a[href$="#' + id + '"]').click()
        const column = page.locator('#services article.is-current')
        await column.waitFor()
        assert.equal(await column.getAttribute('id'), id)
        await page.waitForFunction(id => document.activeElement.id === id, id)
        const pos = await column.boundingBox()
        assert.ok(pos.y >= 54 && pos.y < height)
        assert.match(await column.locator('a').getAttribute('href'),/^mailto:studio@ewanqian.site\?subject=/)
        await page.goBack()
      }
      await page.goto(origin + '/#/archive')
      const search = page.locator('input[type="search"]')
      await search.waitFor()
      const rows = page.locator('.archive-line')
      const readIds = () =>
        page
          .locator('.archive-line, .archive-context')
          .evaluateAll((els) => els.map((el) => el.dataset.recordId || el.dataset.presentationId))
      const allIds = await readIds()
      const rowCount = await rows.count()
      for (const [id, context] of [
        ['observe-symbiosis-exhibit-2025', 'observe-symbiosis-pingshan'],
        ['drop-flow-visual-2025', 'drop-flow-hangzhou-biennale'],
      ]) {
        const entry = page.locator('[data-record-id="' + id + '"]')
        const notes = entry.locator('[data-presentation-id="' + context + '"]')
        assert.equal(await page.locator('[data-record-id="' + context + '"]').count(), 0)
        await notes.locator('summary').click()
        assert.ok(await notes.locator('p').isVisible())
      }
      assert.equal(new Set(allIds).size, allIds.length)
      assert.equal(await page.locator('.archive-group').first().locator('.archive-line').count(), projectCount)
      for (const term of ['外滩', 'Izel Yang', 'TIMER']) {
        await search.fill(term)
        assert.ok((await rows.count()) > 0, term)
      }
      for (const alias of ['余佳运', 'Yu Jiayun', '45m2', '45 m²', 'MRI']) {
        await search.fill(alias)
        assert.ok(await page.locator('[data-record-id="yujiayun-45ping-visual-2025"]').isVisible(), alias)
      }
      await search.fill('zzzzzzzzzz')
      await page.locator('.archive-empty button').click()
      assert.equal(await rows.count(), rowCount)
      // A category is meaningful only if it includes historical and presentation records too.
      const filter = page.locator('.archive-search select')
      const categories = await filter
        .locator('option')
        .evaluateAll((opts) => opts.map((opt) => opt.value).filter(Boolean))
      const classified = []
      for (const category of categories) {
        await filter.selectOption(category)
        const ids = await readIds()
        assert.ok(ids.length > 0 && ids.length < allIds.length)
        if (category === 'Exhibition') {
          for (const id of ['ether-fragment-exhibit-2023', 'observe-symbiosis-pingshan', 'vaoe-exhibition-2023'])
            assert.ok(ids.includes(id), 'Missing exhibition: ' + id)
        }
        classified.push(...ids)
      }
      assert.deepEqual(classified.sort(), [...allIds].sort(), 'All projects and editions must remain discoverable')
      await page.goto(origin + '/#/projects')
      await page.locator('.page-production .index-heading nav a').last().click()
      await page.waitForFunction(
        () =>
          document.activeElement.id === 'contact' &&
          document.getElementById('contact').getBoundingClientRect().top < innerHeight,
      )
      assert.ok((await page.locator('#contact').boundingBox()).y >= 54)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
      assert.deepEqual(runtimeErrors, [])
      console.log(
        width,
        language,
        rowCount,
        'rows',
        allIds.length,
        'records • 6 jumps • search, filter, contact OK',
      )
      await page.close()
    }
  }
} finally {
  await browser.close()
}
