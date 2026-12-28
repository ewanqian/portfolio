#!/usr/bin/env node
// Offline inventory for the public registry, its presentations and the React source.
// Pairs with audit:graph and audit:media. No permission or authorship is inferred.
// node scripts/audit-project-covers.mjs [--public] [--json] [--decode]
// --public also compares against built archive JSON. --decode needs ImageMagick.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'

const root = fileURLToPath(new URL('../', import.meta.url))
const file = p => path.join(root, p)
const read = p => JSON.parse(fs.readFileSync(file(p), 'utf8'))
const registry = read('content/project-registry-2026-11.json').projects
const edition = read('content/web-edition.json').projects
const register = read('database/media-publication-register-2026-11.json')
const media = new Map(register.assets.map(a => [a.project_id, a]))
const blocked = new Set(register.withheld_assets.map(a => a.url_or_path))
const has = flag => process.argv.includes('--' + flag)
const projection = has('public') ? new Map(read('assets/data/project-registry-2026-11.json').projects.map(p => [p.id, p])) : null
const errors = [], warnings = [], images = new Set()
const error = (id, issue, target) => errors.push({id, issue, target})
const issue = (id, reason) => warnings.push({id, reason})
const validTitle = value => typeof value === 'string' && value.trim() && !/^(?:null|undefined|tbd|untitled)$/i.test(value.trim())
const checkedFile = url => typeof url === 'string' && url.startsWith('/') && !url.includes('..') && fs.existsSync(file(url)) && fs.statSync(file(url)).isFile()

function cover(id, src) {
  if (!src) return
  if (blocked.has(src) || /\/(?:onefive-classy-crush-signed|posterwall|archive-observation-clean|featured-perceptual-environments)\.webp$/.test(src)) {
    error(id, 'unrelated_or_withheld', src)
  }
  if (src.startsWith('https://')) {
    issue(id, 'remote_image_not_verified')
    return
  }
  if (!checkedFile(src)) return error(id, 'missing_image', src)
  if (images.has(src)) return
  images.add(src)
  const bytes = fs.readFileSync(file(src))
  const webp = bytes.toString('ascii',0,4) === 'RIFF' && bytes.toString('ascii',8,12) === 'WEBP' && bytes.readUInt32LE(4) + 8 <= bytes.length
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
  const png = bytes.toString('hex', 0, 8) === '89504e470d0a1a0a'
  if (!({'.webp':webp, '.jpg':jpg, '.jpeg':jpg, '.png':png})[path.extname(src).toLowerCase()]) {
    error(id, 'invalid_or_unsupported_image_header', src)
  }
  if (has('decode')) {
    const check = spawnSync('magick', [file(src), 'null:'], {encoding:'utf8',timeout:20000})
    if (check.error?.code === 'ENOENT') throw Error('--decode requires ImageMagick')
    if (check.status !== 0) error(id, 'decode_failed', src)
  }
}
function checkLink(id, link) {
  if (!link) return
  let url
  try { url = new URL(link) } catch { return error(id, 'invalid_url', link) }
  if (url.protocol !== 'https:') return error(id, 'non_https_url', link)
  if (url.hostname !== 'ewanqian.site') return
  if (url.hash.startsWith('#/writing/')) {
    const slug = url.hash.slice('#/writing/'.length)
    const p = '/content/writings/' + slug + '.json'
    if (!checkedFile(p)) return error(id, 'missing_article_record', link)
    const doc = read(p)
    if (doc.status !== 'published' || doc.slug !== slug || !doc.articlePath || !checkedFile('/' + doc.articlePath)) error(id, 'invalid_article', link)
    return
  }
  if (url.hash.startsWith('#/')) return // Dynamic destinations covered by browser QA.
  const p = url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '')
  if (!checkedFile(p)) return error(id, 'missing_page', link)
  if (url.hash && !fs.readFileSync(file(p),'utf8').includes('id="' + url.hash.slice(1) + '"')) error(id, 'missing_anchor', link)
}
const projects = registry.map(p => {
  const record = '/works/projects/' + p.id + '.html'
  if (!checkedFile(record)) error(p.id, 'missing_permanent_record', record)
  else {
    const page = fs.readFileSync(file(record),'utf8')
    if (!/<title>[^<>]*\S[^<>]*<\/title>/i.test(page) || !/<h1\b[^>]*>\s*[^<\s]/i.test(page)) error(p.id, 'missing_page_title', record)
  }
  for (const language of ['zh','en']) if (!validTitle(p[language])) error(p.id,'missing_title',language)
  if (/\p{Script=Han}/u.test(p.en)) issue(p.id, 'review_english_title')
  if (!p.image) issue(p.id, 'image_not_assigned')
  if (!p.url) issue(p.id, 'permanent_record_only')
  const asset = media.get(p.id)
  if ((p.image || null) !== (asset?.url_or_path || null)) error(p.id,'media_register_mismatch',p.image)
  cover(p.id, p.image)
  cover(p.id, edition[p.id]?.cover)
  checkLink(p.id, p.url)
  const variants = (p.variants || []).map(v => {
    const id = v.legacy_id || p.id
    if (!validTitle(v.title)) error(id,'missing_presentation_title',p.id)
    checkLink(id, v.url)
    cover(id, v.image)
    return {id:v.legacy_id || null, title:v.title, url:v.url || null, image:v.image || null}
  })
  if (projection) {
    const row = projection.get(p.id)
    for (const field of ['zh','en','url','image']) if (!row || row[field] !== p[field]) error(p.id,'stale_public_projection',field)
    if (row?.variants?.length !== variants.length || variants.some((v,i) => v.title !== row.variants[i]?.title || v.url !== (row.variants[i]?.url || null))) error(p.id,'stale_public_projection','variants')
  }
  return {id:p.id,zh:p.zh,en:p.en,record,url:p.url || null,image:p.image || null,source:asset?.origin,permission:asset?.permission_status,credit:asset?.photographer_or_media_author,variants}
})
const works = fs.readdirSync(file('content/works')).filter(f => f.endsWith('.json')).sort().map(f => {
  const w = read('content/works/' + f)
  if (!validTitle(w.title)) error(w.id, 'missing_work_title', f)
  if (!w.image) issue(w.id, 'work_image_not_assigned')
  cover(w.id, w.image)
  return {id:w.id,title:w.title,src:w.image || null}
})
const summary = {
  projects:projects.length, presentations:projects.flatMap(p => p.variants).length,
  covers:projects.filter(p => p.image).length, permanentOnly:projects.filter(p => !p.url).length,
  works:works.length, sourceImages:images.size, decoded:has('decode'), checkedProjection:!!projection,
  errors:errors.length,warnings:warnings.length
}
const report = {schema:'portfolio-project-covers.v1',summary,errors,warnings,projects,works}
if (has('json')) console.log(JSON.stringify(report, null, 2))
else {
  console.table([summary])
  if (errors.length) console.table(errors)
  if (warnings.length) console.table(warnings)
}
if (errors.length) process.exitCode = 1
