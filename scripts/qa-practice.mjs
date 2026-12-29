// Read-only production smoke for the public reading paths. No third-party playback.
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const { chromium } = await import(process.env.QA_PLAYWRIGHT ? pathToFileURL(process.env.QA_PLAYWRIGHT).href : 'playwright')
const base = (process.env.QA_ORIGIN || 'http://127.0.0.1:4173').replace(/\/$/, '')
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined })
try {
  for (const [width, height, locale] of [[390,844,'zh-CN'],[1440,900,'en-US']]) {
    const page = await browser.newPage({ viewport:{width, height}, locale, reducedMotion:'reduce' })
    const failures = []
    page.setDefaultTimeout(15000)
    page.on('pageerror', e => failures.push(e.message))
    page.on('response', r => {
      if (r.url().startsWith(base + '/') && r.status() >= 400) failures.push([r.status(),r.url()])
    })
    const find = s => page.locator(s)
    async function open(route, selector) {
      await page.goto(base + route, { waitUntil:'domcontentloaded', timeout:30000 })
      await find(selector).first().waitFor()
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route)
    }
    await open('/', '.practice-index')
    assert.equal(await find('.editorial-work-card').count(), 10)
    assert.equal(await find('.home-research-note:visible').count(), 3)
    await find('.research-more summary').click()
    assert.ok(await find('.home-research-note:visible').count() > 3)
    const directions = await find('.practice-index a').evaluateAll(as => as.map(a => a.hash))
    assert.deepEqual(directions, ['#/production#live','#/production#studio','#/production#scan','#/production#advisory','#/production#space'])
    for (const path of directions) {
      const column = '#services article.is-current'
      await open('/' + path,column)
      assert.equal(await find(column).getAttribute('id'),path.split('#').at(-1))
      assert.match(await find(column+' a').getAttribute('href'),/^mailto:studio@ewanqian.site\?subject=/)
      assert.equal(await find('.commission-highlights').count(),0)
      const y = (await find(column).boundingBox()).y
      assert.ok(y >= 54 && y < height, path+' '+y)
    }
    await open('/#/projects/yujiayun-45m2','.project-hero-media img')
    assert.match(await find('.project-hero-media img').first().getAttribute('src'),/intro-40s-orange-organic/)
    await open('/#/archive?q=MRI','[data-record-id="yujiayun-45ping-visual-2025"]')
    for (const [slug,n] of [['hero-dome',4],['ether-fragments',2]]) {
      await open('/works/'+slug+'/', 'main figure img')
      assert.equal(await find('main img').count(),n)
      assert.equal(await find('link[rel=canonical]').getAttribute('href'),'https://ewanqian.site/works/'+slug+'/')
      assert.ok(await find('main img').evaluateAll(imgs => Promise.all(imgs.map(async img => {
        img.loading='eager'
        await img.decode()
        const b=img.getBoundingClientRect()
        return b.width>0 && Math.abs(b.width*img.naturalHeight/img.naturalWidth-b.height)<1
      })).then(ok=>ok.every(Boolean))))
    }
    await open('/works/atlas.html','.ax-star[data-expand]')
    const tracks=find('.ax-star')
    const size=await tracks.count()
    const value=find('[data-zoom="0"]')
    await find('.ax-star[data-expand]').first().click()
    assert.notEqual(await value.innerText(),'1×')
    assert.ok(await tracks.count()>size)
    await value.click()
    assert.equal(await value.innerText(),'1×')
    assert.equal(await tracks.count(),size)
    await find('[data-zoom="1"]').click()
    assert.equal(await value.innerText(),'2×')
    await find('[data-zoom="-1"]').click()
    assert.equal(await value.innerText(),'1×')
    assert.deepEqual(failures,[])
    console.log(width, locale, 'directions, writing, MRI, two features, Atlas zoom OK')
    await page.close()
  }
} finally {
  await browser.close()
}
