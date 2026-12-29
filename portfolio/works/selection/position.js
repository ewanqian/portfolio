// Keep ordinary links usable without JS. Match the visible record across translations.
const links = document.querySelectorAll('header nav a')
const parts = [...document.querySelectorAll('main [id]')]
const header = document.querySelector('header')
const contents = document.querySelector('.contents')
const current = () => document.getElementById(location.hash.slice(1))
const bio = current()?.closest('details')
if (bio) bio.open = true

// The home page has five editions. The older archive has Chinese and English.
function rememberLanguage() {
  if (location.protocol === 'file:') return
  const language = document.documentElement.lang
  const edition = {'zh-CN':'zh','zh-HK':'hk','zh-TW':'hk'}[language] || language
  try {
    localStorage.setItem('portfolio-edition', edition)
    localStorage.setItem('portfolio-lang', language.startsWith('zh') ? 'zh' : 'en')
  } catch {
    // A blocked storage preference must not prevent normal navigation.
  }
}

function retainPosition() {
  const bar = header.getBoundingClientRect().bottom
  const index = contents?.getBoundingClientRect()
  const top = index?.top <= bar + 1 ? index.bottom : bar
  const target = current()
  const y = target?.getBoundingClientRect().top
  const intro = document.querySelector('details[open] p')
  let id = intro?.id || ''
  if (scrollY > 0) {
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1
    for (const part of parts) {
      if (!part.getClientRects().length) continue
      const start = part.getBoundingClientRect().top
      if (start <= top + 20) id = part.id
      // The last short works can never reach the top of a tall viewport.
      if (atEnd && part.matches('li,article') && start >= top && start < innerHeight) {
        id = part.id
        break
      }
    }
    if (id === 'profile' && intro) id = intro.id
    // Keep an explicit target in a two-column gallery or at the end of the page.
    if (y >= top && (y <= top + 20 || (atEnd && y < innerHeight))) id = target.id
  }
  for (const link of links) if (link.hash.slice(1) !== id) link.hash = id
}
header.addEventListener('focusin', retainPosition)
header.addEventListener('pointerdown', retainPosition)
header.addEventListener('click', retainPosition)
window.addEventListener('hashchange', retainPosition)
window.addEventListener('pageshow', rememberLanguage)
window.addEventListener('pageshow', retainPosition)
