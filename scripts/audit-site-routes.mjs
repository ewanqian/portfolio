#!/usr/bin/env node
// Run after building react/dist. Add --render for local Chromium checks (QA_PLAYWRIGHT, CHROME_BIN).
// No external requests. Detail files go outside the public site, under ROUTE_REPORT.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import os from 'node:os'

const requireReact = createRequire(new URL('../react/package.json', import.meta.url))
const { parse } = requireReact('parse5')
const render = process.argv.includes('--render')
const root = path.resolve(process.env.ROUTE_DIST || 'react/dist')
const output = path.resolve(process.env.ROUTE_REPORT || path.join(os.tmpdir(), 'portfolio-route-audit'))
const origin = 'https://ewanqian.site'
const files = new Set()
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) collect(file)
    if (entry.isFile()) files.add('/' + path.relative(root,file).split(path.sep).join('/'))
  }
}
collect(root)
if (!files.has('/index.html')) throw Error('Missing build output. Run npm --prefix react run build first.')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const unescape = s => { try { return decodeURIComponent(s) } catch { return s } }
function resolveFile(pathname) {
  const p = unescape(pathname)
  return [p, p.replace(/\/$/, '') + '/index.html', p + '.html'].find(name => files.has(name))
}
const sourcePath = file => file.replace(/index\.html$/, '')
const relative = u => u.pathname + u.search + u.hash
const docs = new Map(), outgoing = new Map(), invalid = [], external = new Map()
const text = node => node.value ?? (node.childNodes || []).map(text).join('')
const visit = (node, cb) => { cb(node); for (const child of node.childNodes || []) visit(child, cb) }
function link(source, raw, type, base = new URL(source, origin)) {
  if (!raw || raw === '#' || /^(?:mailto|tel|sms|blob|data|javascript):/i.test(raw)) return
  let u
  try { u = new URL(raw, base) } catch { invalid.push({source, raw, type, reason:'invalid URL'}); return }
  if (!['https:', 'http:'].includes(u.protocol)) return
  if (!['ewanqian.site','www.ewanqian.site'].includes(u.hostname)) {
    if (u.username || u.password || /[?&](?:access_token|token|signature|password|key|auth)=/i.test(u.search)) return
    if (!external.has(u.href)) external.set(u.href,new Set())
    external.get(u.href).add(source)
    return
  }
  const target = relative(u), key = source + '\n' + target
  if (!outgoing.has(key)) outgoing.set(key,{source,target,type})
}
for (const file of files) {
  if (!file.endsWith('.html')) continue
  const source = sourcePath(file), doc = {source, anchors:new Set(), title:''}
  let base = new URL(source, origin)
  visit(parse(read(file)), node => {
    if (!node.tagName) return
    const attrs = Object.fromEntries(node.attrs.map(a => [a.name,a.value]))
    if (attrs.id) doc.anchors.add(attrs.id)
    if (node.tagName==='script' && attrs.id==='atlas-data' && attrs.type==='application/json') {
      const {items} = JSON.parse(text(node))
      doc.nodes = new Set(items.map(it=>it.id))
      for (const it of items) {
        for (const url of [it.href,it.feature]) link(source+'?node='+it.id,url,'atlas',base)
      }
    }
    if (node.tagName === 'title' && node.namespaceURI.includes('xhtml')) doc.title = text(node).trim()
    if (node.tagName === 'base' && attrs.href) base = new URL(attrs.href,base)
    if (node.tagName === 'a' && attrs.name) doc.anchors.add(attrs.name)
    if (['a','area'].includes(node.tagName)) link(source, attrs.href, 'html', base)
    if (node.tagName === 'iframe') link(source, attrs.src, 'frame', base)
    if (node.tagName === 'form') link(source, attrs.action, 'form', base)
    if (node.tagName === 'meta' && attrs['http-equiv']?.toLowerCase()==='refresh') {
      const redirect = attrs.content?.match(/url\s*=\s*['"]?(.*?)['"]?$/i)
      if (redirect) link(source, redirect[1], 'refresh', base)
    }
  })
  docs.set(file,doc)
}
if (files.has('/sitemap.xml')) for (const [,url] of read('/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g))
  link('/sitemap.xml',url.replaceAll('&amp;', '&'),'sitemap')
const app = fs.readFileSync('react/src/App.jsx','utf8')
const routes = [...app.matchAll(/<Route\s+path=["']([^"']+)/g)].map(m=>m[1])
if (!routes.length) throw Error('No React routes found')
const patterns = routes.map(s => new RegExp('^'+s.replace(/:[^/]+/g,'[^/]+')+'/?$'))
const legacy = new Set([...app.matchAll(/['"]([\w-]+)['"]:\s*true/g)].map(m=>m[1]))
const roots = new Set(['/index.html','/portfolio/index.html'])
const routeKey = hash => hash.split(/[?#]/)[1] || '/'
const isRoute = p => patterns.some(re => re.test(p)) || legacy.has(p.match(/^\/works\/([\w-]+)(?:\.html)?$/)?.[1])
const checks = new Map(), redirects = [], renderErrors = [], scans = []
if (render) await renderLocal()
const pending = [], hashRoutes = new Set(), targets = new Set()
for (const edge of outgoing.values()) {
  const {target} = edge, u = new URL(target,origin), file = resolveFile(u.pathname)
  targets.add(target)
  if (!file) { invalid.push({...edge,reason:'missing file'}); continue }
  const node = u.searchParams.get('node')
  if (node && file.endsWith('/works/atlas.html') && !docs.get(file)?.nodes?.has(node))
    invalid.push({...edge,reason:'unknown Atlas node'})
  if (!docs.has(file) || !u.hash) continue
  const spa = roots.has(file) && u.hash.startsWith('#/')
  const key = spa ? routeKey(u.hash) : null
  if (spa) {
    hashRoutes.add(key)
    if (!isRoute(key)) { invalid.push({...edge,reason:'unknown route'}); continue }
  }
  const anchor = unescape(spa ? u.hash.split('#')[2] || '' : u.hash.slice(1))
  if (!anchor || anchor === 'top' || docs.get(file).anchors.has(anchor)) continue
  const instance = checks.get(sourcePath(file) + (spa ? '#' + key : ''))
  if (!instance?.has(anchor)) pending.push({...edge,anchor,reason:'anchor needs review'})
}
const missingTitles = [...docs.values()].filter(d => !d.title).map(d => d.source)
const formatExternal = [...external].map(([target,sources]) => ({target, sources:[...sources]}))
const summary = {documents:docs.size, renderedPaths:checks.size, renderVisits:scans.length, declaredRoutes:routes.length, linkedReactPaths:hashRoutes.size,
  atlasNodes:docs.get('/works/atlas.html')?.nodes?.size,
  uniqueInternal:targets.size, internalEdges:outgoing.size, externalTargets:external.size,
  invalid:invalid.length, pendingAnchors:pending.length, missingTitles:missingTitles.length,
  renderErrors:renderErrors.length, redirects:redirects.length}
fs.mkdirSync(output,{recursive:true})
for (const [name, data] of Object.entries({summary, internal:[...outgoing.values()], external:formatExternal, invalid,
  pending, missingTitles, hashRoutes:[...hashRoutes].sort(), renderErrors, redirects, rendered:scans}))
  fs.writeFileSync(path.join(output,name+'.json'),JSON.stringify(data,null,2)+'\n')
console.log(summary)
if (invalid.length || missingTitles.length || renderErrors.length || (render && pending.length)) process.exitCode=1

// Chromium receives only built files. It cannot reach production, play remote media or follow an external redirect.
async function renderLocal() {
  const { chromium } = await import(process.env.QA_PLAYWRIGHT ? pathToFileURL(process.env.QA_PLAYWRIGHT).href : 'playwright')
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROME_BIN || undefined})
  const scheduled = new Set(), jobs = []
  const enqueue = (source,locale = 'zh') => {
    if (scheduled.has(source+'|'+locale)) return
    scheduled.add(source+'|'+locale)
    jobs.push({source,locale})
  }
  for (const base of ['/','/portfolio/']) {
    for (const route of routes.filter(p=>!p.includes(':'))) enqueue(base+'#'+route)
    for (const pathname of ['archive-2026','cv-records','atlas','timeline','cabinet','cv']) enqueue(base+'works/'+pathname+'.html')
  }
  for (const locale of ['hk','en','ja','ko']) for (const p of ['/','/works','/production','/cv','/writing','/archive']) enqueue('/#'+p,locale)
  const findRoutes = () => {
    for (const {target} of outgoing.values()) {
      const url = new URL(target,origin)
      if (!roots.has(resolveFile(url.pathname)) || !url.hash.startsWith('#/')) continue
      const p = routeKey(url.hash)
      if (isRoute(p)) enqueue(sourcePath(resolveFile(url.pathname))+'#'+p)
    }
  }
  findRoutes()
  async function scan({source,locale}) {
    const page = await browser.newPage({serviceWorkers:'block',viewport:{width:1440,height:900},locale:'zh-CN',reducedMotion:'reduce'})
    try {
      await page.addInitScript(value=>{
        if (window.top !== window.self || location.origin !== "https://ewanqian.site") return
        localStorage.setItem('portfolio-edition',value)
        localStorage.setItem('portfolio-lang',['zh','hk'].includes(value)?'zh':'en')
      },locale)
      await page.route('**/*', async route => {
        const req = route.request(), url = new URL(req.url())
        const file = url.origin===origin && resolveFile(url.pathname)
        if (!file || req.method()!=='GET' || !['document','script','stylesheet','fetch','xhr'].includes(req.resourceType())) return route.abort()
        await route.fulfill({path:path.join(root,file)})
      })
      page.on('pageerror',error => renderErrors.push({source,locale,reason:error.message.slice(0,140)}))
      const response = await page.goto(origin+source,{waitUntil:'domcontentloaded',timeout:12000})
      if (!response?.ok()) throw Error("Unexpected response " + response?.status())
      await page.waitForTimeout(300)
      const state = await page.evaluate(()=>({
        text:document.body.innerText.trim().length,
        anchors:[...document.querySelectorAll('[id], a[name]')].map(e=>e.id||e.name),
        links:[...document.querySelectorAll('a[href],area[href],iframe[src]')].map(e=>e.href||e.src),
      }))
      if (!state.text) renderErrors.push({source,locale,reason:'empty page'})
      const dest = relative(new URL(page.url()))
      scans.push({source, locale, dest, anchors:state.anchors.length, links:state.links.length})
      if (dest !== source) redirects.push({source,locale,dest})
      if (locale==='zh') checks.set(source,new Set(state.anchors))
      for (const href of state.links) link(source, href, 'rendered')
    } catch(err) { renderErrors.push({source,locale,reason:err.message.slice(0,180)}) }
    finally { await page.close() }
  }
  try {
    while (jobs.length) {
      await Promise.all(jobs.splice(0,4).map(scan))
      findRoutes()
    }
  } finally { await browser.close() }
}
