import works from '../../data/generated/works'
import { getWorkTargetUrl, sortWorksForArchive } from '../../data/siteDisplay'
import { homeMainlineWorkIds, pickWorksByIds } from '../../data/siteTaxonomy'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { localizeWork } from '../../i18n/content.js'
import WorkCover from '../content/WorkCover'

const entries = {
  'microwaves-shanghai-2026': {
    zh: ['月球无需真实存在', '2026 · The Point Shanghai', '现场视觉 · 音乐：Izel Yang'],
    en: ['The Moon Need Not Be Real', '2026 · The Point Shanghai', 'Live visuals · Music: Izel Yang'],
  },
  'no-further-input-required': {
    zh: ['无需进一步输入', '2026 · 外滩大会 AI 概念艺术展', '单通道生成影像'],
    en: [
      'No Further Input Required',
      '2026 · Inclusion AI Concept Art Exhibition',
      'Single-channel generative moving image',
    ],
  },
  'drop-flow': {
    zh: ['Drop Flow / 滴流', '2024–2025 · 杭州双年展', '团队合作'],
    en: ['Drop Flow', '2024–2025 · Hangzhou Biennale', 'Collective work'],
  },
  timer: {
    zh: ['TIMER / 控时者', '2024 · UFO Terminal', '团队合作'],
    en: ['TIMER', '2024 · UFO Terminal', 'Collective work'],
  },
  titan: {
    zh: ['柏大辅《TITAN》', '2025 · BO LIVE 深圳', '现场视觉制作'],
    en: ['KASHIWA Daisuke — TITAN', '2025 · BO LIVE Shenzhen', 'Live visual production'],
  },
  'system-ersha-2026': {
    zh: ['SYSTEM × 二砂', '2026 · 郑州', '空间采集与点云影像'],
    en: ['SYSTEM × ERSHA', '2026 · Zhengzhou', 'Spatial capture and point-cloud imagery'],
  },
  'digital-garden-visual-2025': {
    zh: ['数字游园', '2025 · 西安万象城', '公共空间影像'],
    en: ['Digital Garden', '2025 · Xi’an MixC', 'Public-space imagery'],
  },
  'china-ai-gala-2026': {
    zh: ['中国 AI 盛典', '2026 · 开场秀', '机器人影像与机械臂视觉'],
    en: ['China AI Gala', '2026 · Opening show', 'Robotic imagery and mechanical-arm visuals'],
  },
}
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
        const [title, context, role] = entries[work.id]?.[language] || [local.title, local.years, local.subtitle]
        const url = getWorkTargetUrl(work)
        return (
          <article key={work.id} data-work-id={work.id} className="selected-project-card editorial-work-card">
            <a href={url} className="selected-project-thumb editorial-work-image" aria-label={title} tabIndex={-1}>
              <WorkCover editorial work={work} title={title} lazy={!featured} />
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
      </div>
    </section>
  )
  const historical = (
    <section id="previous-works" className="selected-projects-section editorial-work-section r05-section">
      <div className="container">
        <div className="editorial-work-heading">
          <h2>{zh ? '作品与现场' : 'Works & live sets'}</h2>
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
          <h2>{zh ? '合作制作' : 'Collaborative production'}</h2>
          <a href="#/production">{zh ? '制作档案' : 'Production records'} ↗</a>
        </div>
        <ProjectGrid items={sortWorksForArchive(older.filter((w) => production.has(w.id)))} language={language} />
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
