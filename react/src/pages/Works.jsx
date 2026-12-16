import { applyEdition } from '../data/edition.js'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import works from '../data/generated/works'
import { getWorkTargetUrl, sortWorksForArchive, getDisplayImage } from '../data/siteDisplay'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizeWork } from '../i18n/content.js'

import { homeMainlineWorkIds } from '../data/siteTaxonomy'
import WorkCover from '../components/content/WorkCover'

const selectedIds = homeMainlineWorkIds

// Public Work is an editorial index, not a dump of every version/event object.
// Alternate versions and historical nodes remain available through Archive and project pages.
const workIndexIds = [
  'obs-symbiosis-2025',
  'natgeo-crystal-2026',
  'mke-terminal',
  'rain-singapore-visual-2026',
  'yujiayun-45ping-visual-2025',
]
function targetFor(work) {
  const target = getWorkTargetUrl(work)
  return target && target !== '/archive' ? target : ''
}

function SelectedCard({ work, language, index }) {
  const item = applyEdition(localizeWork(work, language),language)
  const target = targetFor(work)
  return (
    <article className="editorial-work-card">
      {target ? (
        <a className="editorial-work-image" href={target}>
          <WorkCover editorial work={work} title={item.title} />
        </a>
      ) : (
        <div className="editorial-work-image">
          <WorkCover editorial work={work} title={item.title} />
        </div>
      )}
      <div className="editorial-work-copy">
        <div className="editorial-work-meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{item.years}</span>
        </div>
        <h3>{target ? <a href={target}>{item.title}</a> : item.title}</h3>
        <p className="editorial-work-summary">{item.summary}</p>
        <div className="editorial-work-role">{item.subtitle}</div>
      </div>
    </article>
  )
}

function IndexRow({ work, language }) {
  const item = applyEdition(localizeWork(work, language),language)
  const target = targetFor(work)
  return (
    <article className="work-index-row">
      {!getDisplayImage(work) ? (
        <span className="index-no-cover" />
      ) : target ? (
        <a
          className={`work-index-thumb ${['rain-singapore-visual-2026', 'yujiayun-45ping-visual-2025'].includes(work.id) ? 'work-index-thumb--ultrawide' : ''}`}
          href={target}
        >
          <WorkCover work={work} title={item.title} lazy />
        </a>
      ) : (
        <div
          className={`work-index-thumb ${['rain-singapore-visual-2026', 'yujiayun-45ping-visual-2025'].includes(work.id) ? 'work-index-thumb--ultrawide' : ''}`}
        >
          <WorkCover work={work} title={item.title} lazy />
        </div>
      )}
      <div className="work-index-year">{item.years}</div>
      <div className="work-index-copy">
        <h3>{target ? <a href={target}>{item.title}</a> : item.title}</h3>
        <p>{item.summary}</p>
      </div>
      <div className="work-index-role">{item.subtitle}</div>
      {target ? (
        <a className="work-index-open" href={target} aria-label={item.title}>
          ↗
        </a>
      ) : (
        <span />
      )}
    </article>
  )
}

function Works() {
  const { language } = useLanguage()
  const isZh = language === 'zh'
  const workMap = new Map(works.map((work) => [work.id, work]))
  const selected = selectedIds.map((id) => workMap.get(id)).filter(Boolean)
  const index = sortWorksForArchive(
    workIndexIds
      .filter((id) => !selectedIds.includes(id))
      .map((id) => workMap.get(id))
      .filter(Boolean),
  )

  return (
    <>
      <Header />
      <main className="page-works editorial-index-page">
        <div className="container index-heading">
          <h1>{isZh ? '作品' : 'Works'}</h1>
          <nav>
            <a href="#/production">{isZh ? '制作与合作' : 'Production'}</a>
            <a href="#/archive">{isZh ? '全部档案' : 'Archive'} ↗</a>
          </nav>
        </div>

        <section className="editorial-work-section">
          <div className="container">
            <div className="editorial-work-heading">
              <h2>{isZh ? '代表作品' : 'Selected works'}</h2>
              <span>{String(selected.length).padStart(2, '0')}</span>
            </div>
            <div className="editorial-work-grid">
              {selected.map((work, index) => (
                <SelectedCard key={work.id} work={work} language={language} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="work-index-section">
          <div className="container">
            <div className="editorial-work-heading">
              <h2>{isZh ? '更多项目' : 'More projects'}</h2>
              <span>{String(index.length).padStart(2, '0')}</span>
            </div>
            <div className="work-index-list">
              {index.map((work) => (
                <IndexRow key={work.id} work={work} language={language} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Works
