import { Link } from 'react-router-dom'
import { practice } from '../../data/practice'
import { display } from '../../data/edition.js'
import works from '../../data/generated/works'
import { getWorkTargetUrl } from '../../data/siteDisplay'
import { homeMainlineWorkIds, pickWorksByIds } from '../../data/siteTaxonomy'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { localizeWork } from '../../i18n/content.js'
import WorkCover from '../content/WorkCover'

function ProjectGrid({ items, language, featured = false }) {
  return (
    <div
      className={
        'selected-project-grid editorial-work-grid' +
        (featured ? ' editorial-recent-grid' : ' editorial-previous-grid')
      }
    >
      {items.map((work) => {
        const local = localizeWork(work, language)
        const card = display(work.id)
        const title = card?.[language] || local.title
        const context = (language==='zh'?card?.context:card?.contextEn) || local.years
        const role = (language==='zh'?card?.role:card?.roleEn) || local.subtitle
        const url = getWorkTargetUrl(work)
        return (
          <article key={work.id} data-work-id={work.id} className="selected-project-card editorial-work-card">
            <a href={url} className="selected-project-thumb editorial-work-image" aria-label={title} tabIndex={-1}>
              <WorkCover editorial work={work} title={title} lazy={!featured}
                sizes={featured ? '(max-width:760px) 100vw, (max-width:1050px) 50vw, 38vw'
                  : '(max-width:760px) 100vw, (max-width:1050px) 33vw, 25vw'} />
            </a>
            <div className="selected-project-content editorial-work-copy">
              <h3>
                <a href={url}>{title}</a>
              </h3>
              <div className="editorial-work-meta">
                <span>{context}</span>
              </div>
              <div className="editorial-work-role">{role}</div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
// Keep every existing homepage project; reorganize only its presentation.
const production = new Set(['system-ersha-2026', 'digital-garden-visual-2025', 'china-ai-gala-2026'])
export default function SelectedWorks({ part = 'all' }) {
  const { language } = useLanguage()
  const zh = language === 'zh'
  const selected = pickWorksByIds(works, homeMainlineWorkIds),
    older = selected.slice(2)
  const recent = (
    <section
      id="works"
      data-curation="canonical"
      className="selected-projects-section editorial-work-section r05-section"
    >
      <div className="container">
        <div className="editorial-work-heading">
          <h2>{zh ? '近期作品' : 'Recent works'}</h2>
          <a href="#/works">{zh ? '全部作品' : 'All works'} ↗</a>
        </div>
        <ProjectGrid items={selected.slice(0, 2)} featured language={language} />
        <nav className="practice-index" aria-label={zh ? '按合作方向查看案例' : 'Commissions by format'}>
          {practice.map(item => (
            <Link to={'/production#' + item.id} key={item.id}>
              {item[language]} <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
  const historical = (
    <section id="previous-works" className="selected-projects-section editorial-work-section r05-section">
      <div className="container">
        <div className="editorial-work-heading">
          <h2>{zh ? '现场与系列作品' : 'Live sets & series'}</h2>
          <a href="#/archive">{zh ? '查看档案' : 'Archive'} ↗</a>
        </div>
        <ProjectGrid items={older.filter((w) => !production.has(w.id))} language={language} />
      </div>
    </section>
  )
  const collaborations = (
    <section id="production" className="selected-projects-section editorial-work-section r05-section">
      <div className="container">
        <div className="editorial-work-heading">
          <h2>{zh ? '空间与舞台影像' : 'Space & stage'}</h2>
          <a href="#/production">{zh ? '项目与邀约' : 'Projects & enquiries'} ↗</a>
        </div>
        <ProjectGrid items={older.filter((w) => production.has(w.id))} language={language} />
      </div>
    </section>
  )
  if (part === 'recent') return recent
  if (part === 'production') return collaborations
  if (part === 'earlier') return historical
  return (
    <>
      {recent}
      {historical}
      {collaborations}
    </>
  )
}
