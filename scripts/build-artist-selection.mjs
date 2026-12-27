// A dated artist selection. Independent of the /cv release, derived from reviewed regional copy.
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const file = name => fileURLToPath(new URL('../' + name, import.meta.url))
const load = name => JSON.parse(fs.readFileSync(file('content/' + name + '.json'), 'utf8'))
const locales = load('invitations')
const { edition, labels, bio, items, sections, creditOrder, artworks } = load('artist-selection')
const ids = new Set(load('project-registry-2026-11').projects.map(p => p.id))
const records = new Set(load('cv-records-2026-11').records.map(r => r.id))
const languages = ['zh','hk','tw','en','ja','ko']
const site = 'https://ewanqian.site'
const page = lang => site + '/works/selection/' + lang + '.html'
const esc = str => {
  assert.ok(typeof str === 'string' && str.trim(), 'Missing regional text')
  return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
const pathTo = url => url.startsWith('#') ? url : '../..' + url
const anchors = new Set(artworks.map(work => '#digital-' + work.id))
const entries = Object.values(sections).flatMap(s => s.entries)
for (const [list, property] of [[entries,'entry'], [creditOrder,'credit']]) {
  assert.equal(new Set(list).size, list.length, 'Duplicate key in ' + property)
  assert.deepEqual(new Set(list), new Set(Object.keys(items).filter(id => items[id][property])))
}
for (const [key,{ projectId, recordId, url, links = [] }] of Object.entries(items)) {
  assert.match(key, /^[a-z0-9-]+$/)
  if (projectId) assert.ok(ids.has(projectId), projectId)
  if (recordId) assert.ok(records.has(recordId), recordId)
  for (const destUrl of [url, ...links.map(l => l.url)].filter(Boolean)) {
    const dest = new URL(destUrl,site)
    assert.ok(anchors.has(destUrl) || (dest.origin === site && /^\/(works\/|#\/)/.test(destUrl) &&
      fs.existsSync(file(dest.pathname.slice(1)))), 'Missing destination ' + destUrl)
    if (destUrl.startsWith('/works/') && dest.hash) {
      const body = fs.readFileSync(file(dest.pathname.slice(1)),'utf8')
      assert.ok(body.includes('id="' + dest.hash.slice(1) + '"'), destUrl)
    }
  }
}
for (const work of artworks) for (const img of work.images) {
  assert.match(img.file,/^[a-z0-9-]+\.jpg$/)
  const digest = createHash('sha256').update(fs.readFileSync(file('works/selection/art/' + img.file))).digest('hex')
  assert.equal(digest, img.sha256, img.file)
}

const alternate = languages.map(l => '<link rel="alternate" hreflang="' + locales[l].lang + '" href="' + page(l) + '">').join('\n')
const jump = (url, text, outside=false) => url
  ? '<a href="' + esc(pathTo(url)) + '">' + text + (outside ? ' <span aria-hidden="true">↗</span>' : '') + '</a>'
  : text

function render(lang) {
  const copy = locales[lang]
  const t = field => esc(field[lang])
  const region = languages.map(l => {
    const v = locales[l]
    return `<a lang="${v.lang}" hreflang="${v.lang}" href="${l}.html"${lang === l ? ' aria-current="page"' : ''}>${esc(v.language)}</a>`
  }).join('')
  const cv = Object.entries(sections).map(([id,block]) => {
    const rows = block.entries.map(key => {
      const item = items[key]
      const related = item.credit ? jump('#credit-'+key,t(labels.credits)) : ''
      return `<li id="entry-${key}" data-key="${key}" data-page="${item.folio}"><span>${esc(item.year)}</span><div>${jump(item.url,t(item.entry),true)}</div><small>${related}</small></li>`
    })
    return `<section class="group" id="group-${id}"><h3>${t(block.title)}</h3><ol>${rows.join('\n')}</ol></section>`
  })
  const credits = creditOrder.map(key => {
    const item = items[key]
    const links = (item.links || []).map(l => jump(l.url,t(l.title),true)).join('')
    const details = t(item.credit).split(/[　 ]{2,}/u).join('<br>')
    return `<li id="credit-${key}" data-key="${key}"><h3>${jump(item.url,t(item.title),true)}</h3><div>${details}${links ? '<div class="related">'+links+'</div>' : ''}</div><small>${item.entry ? jump('#entry-'+key,'CV') : ''}</small></li>`
  })
  const art = artworks.map(work => {
    const title = t(work.title)
    const pictures = work.images.map(image => {
      const name = image.file.split('.')[0]
      const size = name.startsWith('net') ? [1250,1250] : ['jelly','tower'].includes(name) ? [1420,799] : [1450,1450]
      const alt = name.startsWith('net') ? 'NET-' + name.slice(3) : title
      return `<a href="art/${image.file}"><img src="art/${image.file}" alt="${alt}" width="${size[0]}" height="${size[1]}" loading="lazy"></a>`
    })
    return `<article id="digital-${work.id}"><div class="images">${pictures.join('')}</div><h3>${title}</h3>${work.caption ? '<small>'+t(work.caption)+'</small>' : ''}<p>${t(work.description)}</p></article>`
  })
  return `<!doctype html>
<html lang="${copy.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(copy.name)} · ${t(labels.cv)} · ${edition}</title>
<meta name="description" content="${esc(bio[lang][0])}">
<link rel="canonical" href="${page(lang)}">
${alternate}
<link rel="alternate" hreflang="x-default" href="${page('en')}">
<link rel="stylesheet" href="reader.css">
<script src="position.js" defer></script>
</head>
<body id="top">
<header><a class="brand" href="../../">← Ewan Qian</a><nav aria-label="${esc(copy.languages)}">${region}</nav></header>
<main>
<section class="intro" id="profile">
 <div><small>${edition}　/　${t(labels.cv)}</small><h1>${esc(copy.name)}</h1>
 <p>${esc(bio[lang][0])}</p><details><summary>${t(labels.profile)}</summary>${bio[lang].slice(1).map(p=>'<p>'+esc(p)+'</p>').join('\n')}</details>
 <a href="../invite/${lang}.html">${esc(copy.title)} ↗</a></div>
 <figure><a href="../microwaves-shanghai-2026/index.html"><img width="1920" height="1280" alt="${t(items.moon.title)}" src="../microwaves-shanghai-2026/media/live-moons.webp"></a><figcaption>${t(items.moon.title)}　2026</figcaption></figure>
</section>
<nav class="contents"><a href="#cv">CV <sup>${entries.length}</sup></a><a href="#credits">${t(labels.credits)} <sup>${credits.length}</sup></a><a href="#digital">${t(labels.digital)} <sup>${art.length}</sup></a></nav>
<section id="cv"><h2>${t(labels.cv)}</h2>${cv.join('\n')}</section>
<section id="credits"><h2>${t(labels.credits)}</h2><ol>${credits.join('\n')}</ol></section>
<section id="digital"><h2>${t(labels.digital)}</h2><div class="gallery">${art.join('\n')}</div></section>
</main>
<footer><a href="#top">↑ Ewan Qian</a><a href="../../#/cv">CV · 中文 / English ↗</a><a href="../invite/${lang}.html">${esc(copy.title)} ↗</a></footer>
</body>
</html>
`
}
const results = languages.map(l => [file('works/selection/'+l+'.html'), render(l)])
for (const [dest, html] of results) {
  if (process.argv.includes('--check')) assert.ok(fs.readFileSync(dest,'utf8') === html, 'Stale page ' + dest)
  else fs.writeFileSync(dest,html)
}
console.log('Artist selection',results.length,'languages/regions,',entries.length,'records,',creditOrder.length,'credits,',artworks.length,'artworks')
