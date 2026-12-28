import {display} from '../data/edition.js'
import { useState } from 'react'
import registry from '../../../assets/data/project-registry-2026-11.json'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import works from '../data/generated/works'
import nodes from '../data/generated/nodes'
import {
  archiveYear,
  recordArchiveMonth,
  getNodeTargetUrl,
  getWorkTargetUrl,
  sortWorksForArchive,
} from '../data/siteDisplay'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizeNode, localizeWork } from '../i18n/content.js'

const backlogRows = [
  [
    '2025',
    'future-string-tianhua-2025',
    '中央音乐学院王楚婷博士毕业音乐会',
    'Audiovisual 新媒体视觉制作',
    '北京 / 音乐会',
  ],
  ['2025', 'wavefilm-hackathon-staff-2025', '海浪电影周艺动 AI 电影黑客松', '活动执行', '阿那亚 / 黑客松'],
  ['2025', 'westbund-ambient-visual-2025', '上海西岸漩心', '环境视觉', '上海西岸 / 展览'],
  [
    '2025',
    'flatland-mr-content-2025',
    'WWDC Flatland: Mixed Reality Dreams',
    '内容制作',
    'Santa Clara / Mixed Reality',
  ],
  [
    '2025',
    'drop-flow-qingdao-2025',
    '重庆「流光绘影」光影科技艺术节「滴流」',
    '异形屏幕装置',
    '重庆 / 光影科技艺术节',
  ],
  [
    '2024',
    'hallu-matrix-exhibit-2024',
    'THE BOXX「幻觉矩阵」沉浸式多媒体展',
    '参展艺术家',
    '上海 THE BOXX / 展览',
  ],
  [
    '2024',
    'onefive-chocolove-video-2024',
    '@onefive「ChocoLove」/ Release Visual Record',
    '歌词视频制作记录',
    'Official Release',
  ],
  [
    '2023',
    'onefive-underground-visual-2023',
    '@onefive「Underground」/ Live Visual Record',
    '舞台视觉制作记录',
    '日本 / Stage',
  ],
  [
    '2023',
    'onefive-overground-visual-2023',
    '@onefive「Overground」/ Live Visual Record',
    '舞台视觉制作记录',
    '日本 / Stage',
  ],
  [
    '2023',
    'lonely-av-live-2023',
    '上海广播艺术中心「孤独？」',
    '舞台视觉',
    '上海 / Stage',
    '/portfolio/assets/raw-library/event-2023-10-lonely-audiovisual-shanghai-broadcast-02.webp',
  ],
  ['2023', 'observe-symbiosis-k11-2023', '上海 K11「观察与共生」', '视频装置', '上海 K11 / 展览'],
  ['2023', 'vaoe-exhibition-2023', '虚拟航线 VAOE', '策划与呈现', '上海 / 展览'],
  ['2023', 'life-praise-install-2023', '上海世纪汇广场《生命的礼赞》', '气膜装置视觉制作', '上海 / Installation'],
  [
    '2023',
    'nature-numeral-install-2023',
    '龙湖上海奉贤天街「数字空间与自然共生」',
    '视频艺术装置制作',
    '上海 / Installation',
  ],
  [
    '2022',
    'xiexindance-sixiang-gong-visual-2022',
    '谢欣舞蹈剧场《四相》《汞》',
    '影像视觉制作',
    '上海国际舞蹈中心 / 谢欣舞蹈剧场新锐编舞专场影像视觉制作。',
    '/portfolio/assets/raw-library/xiexin-sixiang-poster.webp',
  ],
  [
    '2022',
    'watermusic-multi-visual-2022',
    'CHINATIME Hamburg《Water Music》',
    '多媒体视觉',
    'Hamburg / CHINATIME',
    '/portfolio/assets/raw-library/chinatime-water-music-visual.webp',
  ],
  ['2022', 'xtep-xdna22aw-visual-2022', '上海时装周 XTEP-XDNA', '视频制作', '上海时装周'],
  ['2022', 'migu-olympic-vfx-2022', '北京冬奥会 · 中国移动咪咕', '视觉制作', '中国 / Video'],
  [
    '2022',
    'meta-speaker-install-2022',
    '西岸凤巢 AI PLAZA《元语者・棱镜现实》',
    '地面数字艺术装置',
    '上海西岸凤巢 AI PLAZA 数字艺术装置呈现，和个人介绍中的数字自然、空间感知线索相连。',
  ],
  ['2022', 'matrix-navi-2022', '上海青年艺术博览会「矩阵导航」', '参展', '上海 / Art Fair'],
  ['2021', 'zcool-hp-live-2021', '站酷 2021 CUBE 设计大会 HP G8 工作站发布会', '视觉制作', '北京 / Stage'],
  ['2021', 'rythem-newyear-live-2021', '上海新天地 Rythem 新年跨年演出', '视觉制作', '上海 / Stage'],
]

const projectIds = new Set(registry.projects.map((record) => record.id))
const workMap = new Map(works.map((work) => [work.id, work]))
const primary = sortWorksForArchive(registry.projects)
// These two work records explicitly reference the same dated presentation via relatedNodes.
// Group only their rendered rows. Both source entries and links stay accessible.
const linkedPresentations = new Map()
for (const [workId, nodeId] of [
  ['observe-symbiosis-exhibit-2025', 'observe-symbiosis-pingshan'],
  ['drop-flow-visual-2025', 'drop-flow-hangzhou-biennale'],
]) {
  const work = workMap.get(workId)
  const event = nodes.find((node) => node.id === nodeId)
  if (
    event &&
    work?.relatedNodes?.includes(nodeId) &&
    String(work.years) === String(event.year) &&
    !projectIds.has(workId)
  )
    linkedPresentations.set(workId, event)
}
const groupedIds = new Set([...linkedPresentations.values()].map((node) => node.id))
const additional = sortWorksForArchive([
  ...works.filter((w) => !projectIds.has(w.id)).map((w) => ({ ...w, source: 'work' })),
  ...nodes
    .filter((n) => !projectIds.has(n.id) && !workMap.has(n.id) && !groupedIds.has(n.id))
    .map((n) => ({ ...n, source: 'node' })),
  ...backlogRows
    .filter(([, id]) => !projectIds.has(id) && !workMap.has(id) && !nodes.some((n) => n.id === id))
    .map(([year, id, title, role, context]) => ({ year, id, title, role, context, source: 'history' })),
])
const labels = {
  Production: ['合作制作', 'Production'],
  Live: ['现场', 'Live'],
  Music: ['音乐', 'Music'],
  Exhibition: ['展览', 'Exhibition'],
  Research: ['研究', 'Research'],
}
// Facets affect browsing only. Keep each edition's original ID, medium and credits.
const legacyTypes = {
  'ar-exhibition': 'Exhibition',
  'competition-presentation': 'Exhibition',
  exhibition: 'Exhibition',
  'immersive-live': 'Live',
  'live-experiment': 'Live',
  workshop: 'Research',
  'current-collaboration': 'Production',
  'event-visual-system': 'Production',
  'Museum / Hypertext Installation': 'Exhibition',
  'Festival / Audiovisual': 'Live',
  'Live Performance / Audiovisual': 'Live',
  'Digital Environment / Exhibition': 'Exhibition',
  'Exhibition / Digital Environment': 'Exhibition',
  'Live Experiment / Process': 'Live',
}
const editionTypes = {
  'drop-flow-visual-2025': 'Exhibition',
  'drop-flow-hangzhou-biennale': 'Exhibition',
  'timer-loading-access-2-2024': 'Live',
  titan: 'Live',
  'flatland-mr-content-2025': 'Production',
  'drop-flow-qingdao-2025': 'Exhibition',
  'hallu-matrix-exhibit-2024': 'Exhibition',
  'onefive-chocolove-video-2024': 'Production',
  'onefive-underground-visual-2023': 'Production',
  'onefive-overground-visual-2023': 'Production',
  'observe-symbiosis-k11-2023': 'Exhibition',
  'vaoe-exhibition-2023': 'Exhibition',
}
function archiveCategory(item) {
  if (!item.source) return item.category
  return editionTypes[item.id] || legacyTypes[item.type] || legacyTypes[item.category] || item.category
}
function projectRow(item, language) {
  const work = workMap.get(item.id)
  const local = work && localizeWork(work, language)
  const edition = display(item.id)
  const direct = (work && getWorkTargetUrl(work)) || item.url
  const permalink = '/works/projects/' + item.id + '.html'
  return {
    title: edition?.[language] || (language === 'en' && /[一-龥]/.test(item.en) && local?.title) || item[language] || item.zh,
    label: labels[item.category]?.[language === 'zh' ? 0 : 1] || item.category,
    description: (language==='zh'?edition?.role:edition?.roleEn)||local?.subtitle,
    search: [
      item.zh,
      item.en,
      item.category,
      item.variants?.map((v) => v.title).join(' '),
      work?.title,
      work?.titleEn,
      work?.subtitle,
      work?.summary,
      item.id === 'yujiayun-45ping-visual-2025' ? '余佳运 Yu Jiayun 45m2 45 m² MRI 开场影片 Concert Opening' : '',
    ],
    url: direct?.replace(/^https:\/\/ewanqian\.site\//, '/') || permalink,
    permalink,
  }
}
function extraRow(item, language) {
  const onefive = {
    'onefive-chocolove-video-2024': ['ChocoLove / ショコラブ', 'chocolove', '官方歌词视频', 'Official lyric video'],
    'onefive-overground-visual-2023': ['Overground', 'overground', '东京 · EX THEATER ROPPONGI', 'Tokyo · EX THEATER ROPPONGI'],
    'onefive-underground-visual-2023': ['Underground', 'underground', '大阪 · Yogibo META VALLEY', 'Osaka · Yogibo META VALLEY'],
  }[item.id]
  if (onefive) return {
    title: '@onefive · ' + onefive[0],
    label: language === 'zh' ? '分号 C' : 'Semicolon C',
    description: onefive[language === 'zh' ? 2 : 3],
    url: '/works/onefive-semicolonc.html#' + onefive[1],
    search: [item.title, item.role, onefive[2], onefive[3], '分号 C', 'Semicolon C'],
  }
  if (item.source === 'history') return { title: item.title, label: item.role, description: item.context }
  const event = linkedPresentations.get(item.id)
  const context = event && localizeNode(event, language)
  const node = item.source === 'node'
  const local = node ? localizeNode(item, language) : localizeWork(item, language)
  return {
    title: local.title,
    label: node ? local.category : local.subtitle,
    description: local.summary,
    search: [
      item.title,
      item.titleEn,
      item.subtitle,
      event?.title,
      context?.title,
      context?.summary,
      context?.category,
    ],
    context: context && { id: event.id, summary: context.summary, url: getNodeTargetUrl(event) },
    url: node ? getNodeTargetUrl(item) : getWorkTargetUrl(item),
  }
}
function Archive() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  const [query, setQuery] = useState(()=>new URLSearchParams(location.hash.split('?')[1]).get('q')||'')
  const [category, setCategory] = useState(()=>new URLSearchParams(location.hash.split('?')[1]).get('type')||'')
  function update(q,type) {
    setQuery(q)
    setCategory(type)
    const params=new URLSearchParams()
    if(q)params.set('q',q)
    if(type)params.set('type',type)
    window.history.replaceState(window.history.state,'','#/archive'+(params.size?'?'+params:''))
  }
  const words = query.trim().toLowerCase().split(/\s+/)
  const sections = [
    [zh ? '项目' : 'Projects', primary, projectRow],
    [zh ? '展演与其他记录' : 'Presentations & other records', additional, extraRow],
  ].map(([name, items, localize]) => ({
    name,
    rows: items
      .filter((item) => !category || archiveCategory(item) === category)
      .map((item) => ({
        ...localize(item, language),
        id: item.id,
        year: item.years || item.year,
        month: recordArchiveMonth(item),
      }))
      .filter((row) => {
        const text = [row.title, row.year, row.label, row.description, ...(row.search || [])]
          .join(' ')
          .toLowerCase()
        return words.every((w) => text.includes(w))
      }),
  }))
  const count = sections.reduce((n, group) => n + group.rows.length, 0)
  return (
    <>
      <Header />
      <main className="page-archive">
        <div className="container">
          <div className="index-heading">
            <h1>{zh ? '档案' : 'Archive'}</h1>
            <nav>
              <Link to="/gaussian-scenes">{zh ? '空间样本' : 'Spatial studies'}</Link>
              <a href="/works/atlas.html">{zh ? '图谱' : 'Atlas'}</a>
              <a href="/works/timeline.html">{zh ? '时间线' : 'Timeline'}</a>
              <a href="/works/archive-2026.html">{zh ? '永久目录' : 'Record index'}</a>
            </nav>
          </div>
          <div className="archive-search" role="search">
            <input
              type="search"
              value={query}
              onChange={(e) => update(e.target.value,category)}
              placeholder={zh ? '搜索项目、地点或年份' : 'Search title, place or year'}
              aria-label={zh ? '搜索档案' : 'Search archive'}
            />
            <select
              aria-label={zh ? '项目类型' : 'Project type'}
              value={category}
              onChange={(e) => update(query,e.target.value)}
            >
              <option value="">{zh ? '全部记录' : 'All records'}</option>
              {Object.entries(labels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label[zh ? 0 : 1]}
                </option>
              ))}
            </select>
            <span role="status">
              {count} {zh ? '条' : 'results'}
            </span>
          </div>
          {!count && (
            <div className="archive-empty">
              {zh ? '没有匹配的记录。' : 'No matching records. '}
              <button
                type="button"
                onClick={() => {
                  update('','')
                }}
              >
                {zh ? '清除筛选' : 'Clear filters'}
              </button>
            </div>
          )}
          {sections.map(
            ({ name, rows }) =>
              rows.length > 0 && (
                <section className="section archive-group" key={name}>
                  <h2>
                    {name} <small>{rows.length}</small>
                  </h2>
                  {rows.map((row) => (
                    <article
                      key={row.id}
                      className="archive-line"
                      data-record-id={row.id}
                      data-record-year={archiveYear(row.year)}
                      data-record-month={row.month}
                    >
                      <span>{row.year}</span>
                      <div>
                        <h3>{row.url ? <a href={row.url}>{row.title}</a> : row.title}</h3>
                        {row.description && <p>{row.description}</p>}
                        {row.context && (
                          <details className="archive-context" data-presentation-id={row.context.id}>
                            <summary>{zh ? '展览记录' : 'Exhibition notes'}</summary>
                            <p>{row.context.summary}</p>
                            {row.context.url && <a href={row.context.url}>{zh ? '相关作品' : 'Related work'} ↗</a>}
                          </details>
                        )}
                      </div>
                      <span>{row.label}</span>
                      {row.permalink && row.permalink !== row.url && (
                        <a href={row.permalink} aria-label={(zh ? '档案 · ' : 'Record · ') + row.title}>
                          {zh ? '档案' : 'Record'} ↗
                        </a>
                      )}
                    </article>
                  ))}
                </section>
              ),
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
export default Archive
