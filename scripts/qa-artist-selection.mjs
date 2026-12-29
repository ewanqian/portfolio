// Browser checks for all regional editions and the project links, also usable against Pages.
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {chromium} = await import(process.env.QA_PLAYWRIGHT ? pathToFileURL(process.env.QA_PLAYWRIGHT).href : 'playwright')
const origin = (process.env.QA_ORIGIN || 'http://127.0.0.1:4173').replace(/\/$/,'')
const codes = JSON.parse(fs.readFileSync(new URL('../content/invitations.json',import.meta.url)))
const data = JSON.parse(fs.readFileSync(new URL('../content/artist-selection.json',import.meta.url)))
for(const id of ['tokyo','xiexin','onefive']) assert.ok(data.creditOrder.includes(id),id)
assert.equal(data.creditOrder.length,38)
const paths = Object.keys(codes)
const editions = ['zh','hk','en','ja','ko']
const languageLabels = ['简体中文','繁體中文','English','日本語','한국어']
const directLinks = {
  'drop-biennale':'drop-flow.html#biennale', 'drop-719':'drop-flow.html#room719',
  'drop-camp':'drop-flow.html#loading', 'drop-cloud':'drop-flow.html#point-cloud', spaceport:'vaoe.html#spaceport'
}
const browser = await chromium.launch({executablePath:process.env.CHROME_BIN || undefined})
const errors = []
try {
  const p = await browser.newPage({viewport:{width:390,height:844}, reducedMotion:'reduce'})
  p.on('pageerror',error => errors.push(String(error)))
  p.setDefaultTimeout(16000)
  for (const [n,code] of paths.entries()) {
    const url = origin+'/works/selection/'+code+'.html'
    await p.goto(url+'#credit-yu-45')
    assert.equal(await p.locator('html').getAttribute('lang'),codes[code].lang)
    assert.deepEqual(await p.locator('header nav a').allTextContents(),languageLabels)
    assert.equal(await p.locator('a[href*="tw.html"]').count(),0)
    assert.equal(await p.locator('.edition').innerText(),'CV '+data.edition)
    for (const [key, destination] of Object.entries(directLinks)) {
      const links = await p.locator('#entry-'+key+' > div > a,#credit-'+key+' h3 a').evaluateAll(list => list.map(a => a.getAttribute('href')))
      assert.deepEqual(links,Array(data.items[key].entry ? 2 : 1).fill('../../works/'+destination),key)
    }
    assert.equal(await p.locator('#cv li').count(),45)
    assert.equal(await p.locator('#entry-vrplay a').first().getAttribute('href'),'../../works/projects/vrplay-2025.html')
    assert.doesNotMatch(await p.locator('#credit-can-festival').innerText(),/同台|現場 VJ|现场 VJ|Live VJ|라이브 VJ/i)
    assert.match(await p.locator('#credit-drop-biennale').innerText(),/象山|Xiangshan|샹산/)
    assert.equal(await p.locator('#credits li').count(),data.creditOrder.length)
    assert.equal(await p.locator('#digital article').count(),5)
    assert.equal(await p.locator('img').count(),8)
    await p.evaluate(()=>Promise.all([...document.images].map(i=>{ i.loading='eager';return i.decode() })))
    for(const width of [320,390,768,1440]) {
      await p.setViewportSize({width,height:860})
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,code+' '+width)
      assert.ok(await p.locator('.contents').evaluate(el=>el.offsetHeight<=52),'wrapped index '+code+' '+width)
    }
    const target=editions[(editions.indexOf(code)+1)%editions.length]
    await p.setViewportSize({width:n%2 ? 390 : 1440,height:844})
    await p.locator('#credit-yu-45').evaluate(el=>el.scrollIntoView())
    await p.locator('header nav a[hreflang="'+codes[target].lang+'"]').click()
    await p.waitForURL('**/selection/'+target+'*#credit-yu-45')
    assert.ok((await p.locator('#credit-yu-45').textContent()).includes(data.items['yu-45'].title[target]))
    await p.waitForFunction(()=>{
      const y=document.querySelector(':target').getBoundingClientRect().top
      return y >= document.querySelector('.contents').getBoundingClientRect().bottom && y < innerHeight
    })
    assert.equal(await p.evaluate(()=>localStorage.getItem('portfolio-edition')),target)
    await p.locator('#credit-yu-45 small a').click()
    assert.equal(new URL(p.url()).hash,'#entry-yu-45')
    await p.locator('#entry-yu-45 small a').click()
    assert.equal(new URL(p.url()).hash,'#credit-yu-45')
    assert.equal(await p.evaluate(()=>[...document.links].filter(a=>a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).length),0)
    console.log(code,'→',target,'44 entries,',data.creditOrder.length,'credits, 5 works, 8 images, language anchor, internal links OK')
  }
  for (const route of new Set(Object.values(data.items).flatMap(r=>[r.url,...(r.links||[]).map(l=>l.url)]).filter(u=>u.startsWith('/#/')))) {
    await p.goto(origin+route)
    await p.locator('main h1').first().waitFor()
    assert.equal(new URL(p.url()).hash,route.slice(1))
    assert.doesNotMatch(await p.locator('main h1').first().innerText(),/not found|404|未找到/i)
    console.log(route,(await p.locator('main h1').first().innerText()).slice(0,68))
  }
  await p.goto(origin+'/#/cv')
  await p.locator('.cv-editions a').first().waitFor()
  assert.deepEqual(await p.locator('.cv-editions a').allTextContents(),languageLabels)
  const q=await browser.newPage({javaScriptEnabled:false})
  for(const code of paths){
    await q.goto(origin+'/works/invite/'+code+'.html')
    await q.locator('a[href*="/selection/"]').click()
    assert.equal(await q.locator('html').getAttribute('lang'),codes[code === 'tw' ? 'hk' : code].lang)
    assert.equal(await q.locator('#credits li').count(),data.creditOrder.length)
  }
  assert.deepEqual(errors,[])
  console.log('All booking paths without JS and CV links passed')
} finally { await browser.close() }
