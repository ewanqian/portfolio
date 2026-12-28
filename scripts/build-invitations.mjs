import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const copy = JSON.parse(fs.readFileSync(path.join(root, 'content/invitations.json'), 'utf8'))
const selection = JSON.parse(fs.readFileSync(path.join(root, 'content/artist-selection.json'), 'utf8'))
const out = path.join(root, 'works/invite')
fs.mkdirSync(out, {recursive: true})
const site = 'https://ewanqian.site'
const address = 'qianewan@gmail.com'
const routes = ['../microwaves-shanghai-2026/index.html','../system-ersha.html','../drop-flow.html']
const photos = [
  ['/works/microwaves-shanghai-2026/media/live-moons.webp', 1920, 1280, 2026],
  ['/assets/home/system-ersha-structure.webp', 3435, 1601, 2026],
  ['/assets/home/hero-dropflow-ufo-2025.webp', 2560, 1920, 2025]
]
const esc = t => t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const page = slug => site + '/works/invite/' + slug + '.html'
const entries = ['zh','hk','en','ja','ko'].map(id => [id,copy[id]])
const arrow = '<span class="arrow" aria-hidden="true">↗</span>'
const alternates = entries.map(([id, item]) =>
  `<link rel="alternate" hreflang="${item.lang}" href="${page(id)}">`).join('\n')
// The public booking address and its two subjects must work with scripts disabled.
function email(label, subject) {
  return `<!--email_off--><a class="mail" href="mailto:${address}?subject=${encodeURIComponent(subject)}">${esc(label)} ${arrow}</a><!--/email_off-->`
}
function project([src, width, height, year], index, data) {
  const [name,role,alt] = data
  return `<li id="project-${index+1}"><a class="project" href="${routes[index]}">
  <img src="../..${src}" width="${width}" height="${height}" alt="${esc(alt)}" ${index ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
  <div class="caption"><h3>${esc(name)} ${arrow}</h3><time datetime="${year}">${year}</time></div>
  <p>${esc(role)}</p>
</a></li>`
}
for (const [slug, t] of Object.entries(copy)) {
  const current = slug === 'tw' ? 'hk' : slug
  const title = esc(t.title + ' — ' + t.name)
  const desc = esc(t.scope + ' · VIRTURA — ' + t.group)
  const nav = entries.map(([id,v]) => `<a lang="${v.lang}" hreflang="${v.lang}" href="${id}.html"${id === current ? ' aria-current="page"' : ''}>${esc(id === 'hk' ? '繁體中文' : v.language)}</a>`).join('\n')
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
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
<meta property="og:image" content="${site + photos[0][0]}">
<meta property="og:image:width" content="${photos[0][1]}">
<meta property="og:image:height" content="${photos[0][2]}">
<meta property="og:image:alt" content="${esc(t.projects[0][2])}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="invite.css">
<script src="../selection/position.js" defer></script>
</head>
<body>
<header>
<a class="home" href="../../" aria-label="Ewan Qian · ${esc(t.home)}"><span aria-hidden="true">←</span><span class="name">Ewan Qian</span><span>${esc(t.home)}</span></a>
<nav aria-label="${esc(t.languages)}">
${nav}
</nav>
</header>
<main>
<section class="intro" aria-labelledby="title">
  <h1 id="title">${esc(t.title)}</h1>
  <section id="personal">
    <h2>${esc(t.personal)}</h2>
    <p>${esc(t.scope)}</p>
    ${email(address,t.subject)}
  </section>
  <section id="team">
    <h2>${esc(t.team)}</h2>
    <p>${esc(t.group)}</p>
    ${email(t.via,t.teamSubject)}
  </section>
  <p class="brief">${esc(t.brief)}</p>
  <a class="mail" href="../selection/${current}.html">CV ${selection.edition} · ${esc(selection.labels.credits[slug])} ↗</a>
</section>
<section class="works" aria-labelledby="examples">
  <h2 id="examples">${esc(t.selection)}</h2>
  <ul>
  ${photos.map((p,i) => project(p,i,t.projects[i])).join('\n  ')}
  </ul>
</section>
</main>
<footer><a class="home" href="../../">← ${esc(t.home)}</a><!--email_off--><a href="mailto:${address}">${address}</a><!--/email_off--></footer>
</body>
</html>
`
  fs.writeFileSync(path.join(out, slug + '.html'),html)
}
