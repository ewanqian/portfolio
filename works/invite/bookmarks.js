// Old invitation pages also served as galleries. Preserve explicit work bookmarks.
const destinations = new Map([
  ['#examples', '../../#/projects'],
  ['#project-1', '../microwaves-shanghai-2026/'],
  ['#project-2', '../system-ersha.html'],
  ['#project-3', '../drop-flow.html']
])
function openBookmark() {
  const target = destinations.get(location.hash)
  if (target) location.replace(target)
}
window.addEventListener('hashchange',openBookmark)
openBookmark()
