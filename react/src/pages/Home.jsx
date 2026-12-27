import writings from '../data/generated/writings'
import { homeImages } from '../data/homeImages.js'
import edition from '../data/edition.js'
import './Edition.css'

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import SelectedWorks from '../components/sections/SelectedWorks'
import ArtistLinks from '../components/sections/ArtistLinks'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { artistProfile } from '../data/artistProfile'

const layout = new URLSearchParams(window.location.search).get('layout')
const mode = ['feature','index','reader'].includes(layout) ? layout : edition.layout

function invitationLocale(lang) {
  const locale = navigator.language.toLowerCase()
  if (lang === 'zh') {
    if (/^zh-(?:hant-)?(?:hk|mo)/.test(locale)) return 'hk'
    if (locale.startsWith('zh-tw') || locale.startsWith('zh-hant')) return 'tw'
    return 'zh'
  }
  if (/^(ja|ko)(-|$)/.test(locale)) return locale.slice(0,2)
  return 'en'
}

function HomeInfo() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  return (
    <section className="home-info-section" id="about" aria-labelledby="about-title">
      <div className="container home-info-grid">
        <div className="about-photo"><h2 className="home-info-label" id="about-title">
          {zh ? '关于' : 'About'}
        </h2>
          <a href={edition.portrait} aria-label={zh?'打开艺术家肖像原图':'View original artist portrait'}>
            <img src={edition.portrait} srcSet={homeImages[edition.portrait]} sizes="260px" alt="钱誉文 / Ewan Qian" width="1290" height="1290" loading="lazy" />
          </a>
        </div>
        <div className="home-info-copy">
          <p>{artistProfile[language].bio}</p>
          <details className="artist-extended">
            <summary>{zh ? '完整介绍' : 'Long biography'}</summary>
            {artistProfile[language].extended.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </details>
          <div className="home-info-links">
            <Link to="/cv">CV</Link>
            <a href={edition.portrait} download="Ewan-Qian-Artist-Photo.png">{zh?'艺术家肖像':'Artist photo'} ↓</a>
            <Link to="/archive">{zh ? '完整档案' : 'Archive'}</Link>
            <a href="/works/atlas.html">{zh ? '图谱' : 'Atlas'}</a>
            <Link to="/writing">{zh ? '写作' : 'Writing'}</Link>
            <Link to="/workshops">{zh ? '工作坊' : 'Workshops'}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
function CurrentResearch() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  const entries = writings.filter(item => item.articlePath && item.status === 'published' && item.featured)
    .sort((a,b) => (a.order ?? 999) - (b.order ?? 999))
  for (const id of ['after-bpm-system-from-sync-to-work-2026', 'entropy-two-screen-2026', 'performable-music']) {
    const item = writings.find(entry => entry.id === id && entry.articlePath)
    if (item && !entries.includes(item)) entries.push(item)
  }
  const highlights = ['moon-performance-review-2026', 'reactor-bpm-system-2026', 'entropy-two-screen-2026']
  const selected = highlights.map(id => entries.find(item => item.id === id)).filter(Boolean)
  const remaining = entries.filter(item => !selected.includes(item))
  function article(item) {
    const title = zh ? item.title : item.titleEn || item.title
    return (
      <article key={item.id} className="home-research-note">
        {item.publicationUrl
          ? <a href={item.publicationUrl}>{title}</a>
          : <Link to={'/writing/' + (item.slug || item.id)}>{title}</Link>}
        <p>{item.date}　{item.status === 'draft' && (zh ? '研究草案 · ' : 'Draft · ')}{zh ? item.summary : item.summaryEn || item.summary}</p>
      </article>
    )
  }
  return (
    <section id="reading" className="home-current-research r05-section" aria-labelledby="home-research-heading">
      <div className="container home-info-grid">
        <h2 className="home-info-label" id="home-research-heading">
          {zh ? '写作与研究' : 'Writing & research'}
        </h2>
        <div className="home-info-copy home-research-content">
          <div className="home-research-notes">
            {selected.map(article)}
            {remaining.length > 0 && <details className="research-more">
              <summary>{zh ? '另有 ' + remaining.length + ' 篇选文' : remaining.length + ' more selected texts'}</summary>
              {remaining.map(article)}
            </details>}
          </div>
          <Link className="home-research-index-link" to="/writing">
            {zh ? '全部文章' : 'All writing'} ↗
          </Link>
        </div>
      </div>
    </section>
  )
}
function HomeDirectory() {
  const trigger = useRef(null)
  const [active, setActive] = useState('works')
  useEffect(() => {
    const sections = document.querySelectorAll('.r05-content > section[id]')
    let frame
    function update() {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const current = [...sections].filter((el) => el.getBoundingClientRect().top <= 116).pop()
      setActive(atEnd ? 'artist-links' : current?.id || 'works')
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  const [expanded, setExpanded] = useState(false)
  const { language } = useLanguage()
  const zh = language === 'zh'
  const entries = [
    ['works', zh ? '近期作品' : 'Recent works'],
    ['previous-works', zh ? '现场与系列作品' : 'Live sets & series'],
    ['production', zh ? '空间与舞台影像' : 'Space & stage'],
    ['reading', zh ? '写作与研究' : 'Writing & research'],
    ['about', zh ? '关于' : 'About'],
    ['artist-links', zh ? '公开平台' : 'Links'],
  ]
  function dismiss(event) {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false)
      trigger.current?.focus()
    }
  }
  function go(id) {
    setExpanded(false)
    requestAnimationFrame(() => {
      const section = document.getElementById(id)
      if (!section) return
      section.tabIndex = -1
      section.focus({ preventScroll: true })
      section.scrollIntoView({ block: 'start', behavior: 'instant' })
      setActive(id)
    })
  }
  return (
    <aside className={'r05-directory' + (expanded ? ' is-expanded' : '')} onKeyDown={dismiss}>
      <Hero />
      <nav className="invitation-links" aria-label={zh ? '项目邀约' : 'Enquiries'}>
        <Link to="/production#contact">{zh ? '演出与委托' : 'Bookings & commissions'} ↗</Link>
        <a href={'/works/invite/' + invitationLocale(language) + '.html'} lang="en">Languages ↗</a>
      </nav>
      <button
        type="button"
        ref={trigger}
        className="r05-mobile-directory-toggle"
        aria-expanded={expanded}
        aria-controls="r05-directory-body"
        onClick={() => setExpanded((v) => !v)}
      >
        {zh ? '本页目录' : 'On this page'}
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <div id="r05-directory-body">
        <nav aria-label={zh ? '首页目录' : 'On this page'} className="r05-section-nav">
          {entries.map(([id, label], i) => (
            <button
              key={id}
              type="button"
              aria-current={active === id ? 'location' : undefined}
              onClick={() => go(id)}
            >
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="r05-directory-links">
          <Link to="/cv">{zh ? '履历' : 'CV'} / PDF</Link>
          <Link to="/archive">{zh ? '完整档案' : 'Archive'}</Link>
          <a href="/works/atlas.html">{zh ? '个人图谱' : 'Atlas'}</a>
          <Link to="/production#field">{zh ? '实地扫描' : 'Field scans'}</Link>
        </div>
      </div>
    </aside>
  )
}
export default function Home() {
  return (
    <>
      <Header />
      <main className="editorial-home r05-home" data-layout={mode}>
        <div className="r05-shell">
          <HomeDirectory />
          <div className="r05-content">
            <SelectedWorks part="recent" />
            <SelectedWorks part="earlier" />
            <SelectedWorks part="production" />
            <CurrentResearch />
            <HomeInfo />
            <ArtistLinks />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
