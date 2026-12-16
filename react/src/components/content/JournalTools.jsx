import { useRef, useState } from 'react'

function jump(target) {
  if (!target) return
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}

export default function JournalTools({ writing, zh, markdown }) {
  const headings = [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1])
  return <nav className="journal-tools" aria-label={zh ? '文章导航' : 'Article navigation'}>
    {writing.albums?.map((a, i) =>
      <button key={a.title} onClick={() => jump(document.getElementById('album-' + i))}>
        {zh ? a.title : a.titleEn}　{String(a.items.length).padStart(2, '0')} ↓
      </button>)}
    {writing.id === 'reactor-bpm-system-2026' &&
      <a href="/works/projects/reactor-2026.html">{zh ? 'REACTOR 现场图集' : 'REACTOR photographs'} ↗</a>}
    {writing.id === 'moon-performance-review-2026' &&
      <a href="/works/microwaves-shanghai-2026/">{zh ? '12.04 演出档案' : '12.04 Performance'} ↗</a>}
    <details><summary>{zh ? '文章目录' : 'Contents'}</summary>
      {headings.map((label, i) => <button key={i} onClick={() => jump(
        [...document.querySelectorAll('.markdown-reader .markdown-heading-anchor')].find(node => node.textContent === label.trim())
      )}>{label}</button>)}
    </details>
  </nav>
}

function Album({ album, zh, index }) {
  const dialog = useRef(null)
  const [slide, change] = useState(0)
  const {items} = album
  const title = zh ? album.title : album.titleEn
  const current = items[slide]
  const step = by => change(i => (i + by + items.length) % items.length)
  return <section className="journal-album" id={'album-' + index}>
    <h2>{title}</h2>
    <div className="journal-grid">
      {items.map(({src,caption}, i) => <button key={src} aria-label={caption} onClick={() => {
        change(i)
        dialog.current.showModal()
      }}>
        <img src={src} alt={caption} loading="lazy" decoding="async"/>
        <span>{String(i+1).padStart(2,'0')}　{caption}</span>
      </button>)}
    </div>
    <dialog className="journal-viewer" ref={dialog} aria-label={title} onKeyDown={e => {
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }}>
      <div>
        <button onClick={() => step(-1)}>{zh ? '← 上一张' : '← Back'}</button>
        <span aria-live="polite">{slide+1} / {items.length}</span>
        <button onClick={() => step(1)}>{zh ? '下一张 →' : 'Next →'}</button>
        <button onClick={() => dialog.current.close()}>{zh ? '关闭' : 'Close'} ×</button>
      </div>
      <a href={current.src} target="_blank" rel="noreferrer"><img loading="lazy" src={current.src} alt={current.caption}/></a>
      <div><span>{current.caption}</span><a href={current.src} target="_blank" rel="noreferrer">{zh ? '打开原图' : 'Full size'} ↗</a></div>
    </dialog>
  </section>
}

export function Albums({ albums, zh }) {
  return <div className="container">{albums.map((a,i) =>
    <Album key={i} album={a} index={i} zh={zh}/>)}</div>
}
