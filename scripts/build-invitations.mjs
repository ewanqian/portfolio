import { createRequire } from 'node:module'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const copy = JSON.parse(fs.readFileSync(path.join(root, 'content/invitations.json'), 'utf8'))
// Use the same pre-rendering approach as react/scripts/titan.mjs.
const require = createRequire(new URL('../react/package.json', import.meta.url))
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { build } = require('esbuild')
const result = await build({
  entryPoints: [root+'react/src/pages/Studio.jsx'], platform:'node', format:'cjs',
  bundle:true, external:['react','react/*'], jsx:'automatic', write:false
})
const mod = {exports:{}}
new Function('module','exports','require', result.outputFiles[0].text)(mod,mod.exports,require)
const Studio = mod.exports.default
const out = path.join(root, 'works/invite')
fs.mkdirSync(out, {recursive: true})
const site = 'https://ewanqian.site'
const esc = t => t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const page = slug => site + '/works/invite/' + slug + '.html'
const entries = ['zh','hk','en','ja','ko'].map(id => [id,copy[id]])
const alternates = entries.map(([id, item]) =>
  `<link rel="alternate" hreflang="${item.lang}" href="${page(id)}">`).join('\n')
fs.copyFileSync(root+'react/src/pages/Studio.css', path.join(out, 'studio.css'))
for (const [slug, t] of Object.entries(copy)) {
  const current = slug === 'tw' ? 'hk' : slug
  const content = renderToStaticMarkup(createElement(Studio, {t, edition:current, standalone:true}))
  const title = esc(t.title + ' — ' + t.name)
  const desc = esc(t.scope + ' · VIRTURA — ' + t.group)
  const nav = entries.map(([id,v]) => `<a lang="${v.lang}" hreflang="${v.lang}" href="${id}.html"${id === current ? ' aria-current="page"' : ''}>${esc(id === 'hk' ? '繁體中文' : v.language)}</a>`).join('\n')
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${page(current)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${page('en')}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:site_name" content="Ewan Qian">
<meta property="og:url" content="${page(current)}">
<link rel="stylesheet" href="studio.css">
<link rel="stylesheet" href="invite.css">
<script src="../selection/position.js" defer></script>
<script src="bookmarks.js" defer></script>
</head>
<body>
<header>
<a class="home" href="../../" aria-label="Ewan Qian · ${esc(t.home)}"><span aria-hidden="true">←</span><span class="name">Ewan Qian</span><span>${esc(t.home)}</span></a>
<nav aria-label="${esc(t.languages)}">
${nav}
</nav>
</header>
<!--email_off-->
${content}
<!--/email_off-->
</body>
</html>
`
  fs.writeFileSync(path.join(out, slug + '.html'),html)
}
