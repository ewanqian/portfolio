// Normal links work without JS. Retain the current reading position across regional editions.
const links = document.querySelectorAll('header nav a')
const parts = [...document.querySelectorAll('main [id]')]
const header = document.querySelector('header')
function retainPosition() {
  const top = header.getBoundingClientRect().bottom + 24
  const target = document.getElementById(location.hash.slice(1))
  const visible = target?.getBoundingClientRect()
  let id = ''
  if (visible && visible.top >= top - 20 && visible.top < innerHeight) {
    id = target.id
  } else {
    for (const part of parts) {
      if (part.getBoundingClientRect().top <= top) id = part.id
    }
  }
  for (const link of links) link.hash = id
}
header.addEventListener('focusin', retainPosition)
header.addEventListener('pointerdown', retainPosition)
header.addEventListener('click', retainPosition)
window.addEventListener('hashchange', retainPosition)
window.addEventListener('pageshow', retainPosition)
