import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const prefix = '/assets/projects/china-ai-gala-2026/'
const media = [
  ['robot-cube.jpg', '机器人与盒体空间', 'Robotic figure in box-stage composition'],
  ['robot-light.webp', '机器人影像与光线', 'Robotic figure and spatial light']
]

const facts = {
  zh: [
    ['项目', '中国·AI盛典「AI在一起」开场秀'],
    ['年份', '2026'],
    ['形式', '盒体舞台影像 / 三维场景 / 透视映射'],
    ['制作语境', 'VIRTURA 合作项目'],
    ['钱誉文 / Ewan Qian', '机器人影像与机械臂视觉制作']
  ],
  en: [
    ['Project', 'China AI Gala — AI Together Opening Show'],
    ['Year', '2026'],
    ['Format', 'Box-stage visuals / 3D environments / perspective mapping'],
    ['Production context', 'VIRTURA collaborative production'],
    ['Ewan Qian', 'Robotic imagery and mechanical-arm visuals']
  ]
}

function ChinaAIGala() {
  const { language } = useLanguage()
  const isZh = language === 'zh'

  return (
    <>
      <Header />
      <main className="project-page">
        <section className="project-hero">
          <div className="container project-hero-grid">
            <div className="project-hero-copy">
              <div className="eyebrow">{isZh ? '开场秀影像 · 2026' : 'Opening Show Visuals · 2026'}</div>
              <h1>{isZh ? '中国·AI盛典「AI在一起」' : 'China AI Gala — AI Together'}</h1>
              <p>{isZh
                ? '中国·AI 盛典开场秀为 VIRTURA 合作制作项目。本页集中呈现钱誉文负责的机器人影像与机械臂视觉段落，区别于其他合作者制作的开场秀内容。'
                : 'The China AI Gala opening show was a VIRTURA collaboration. This page focuses on Ewan Qian’s contribution: robotic imagery and mechanical-arm visuals, rather than the other contributors’ opening-show segments.'}</p>
            </div>
            <div className="project-hero-media">
              <img src={prefix + 'mechanical-arm.jpg'} alt={isZh ? '机械臂与盒体舞台的空间视觉画面' : 'Robotic arm inside a mapped box-stage visual'} />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container project-two-column">
            <div>
              <div className="eyebrow">{isZh ? '项目资料' : 'Project facts'}</div>
              <dl className="project-fact-table">
                {facts[language].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
            <div>
              <div className="eyebrow">{isZh ? '空间映射' : 'Spatial mapping'}</div>
              <p className="section-intro">{isZh
                ? '画面首先与舞台几何对齐：盒体边界、中心开口、主观看位和内容安全区在预演中被确定，随后再展开角色、机械结构与镜头运动。'
                : 'Screen geometry comes first. Box boundaries, the central opening, the primary sightline and safe content areas are established in previsualisation before building figure imagery, mechanical forms and camera movement.'}</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="editorial-work-heading"><span>{isZh ? '影像与舞台' : 'Stage and imagery'}</span><span>{String(media.length).padStart(2, '0')}</span></div>
            <div className="project-gallery-grid project-gallery-preserve-frame">
              {media.map(([filename, zh, en]) => (
                <article className="project-gallery-card" key={filename}>
                  <div className="project-gallery-image"><img src={prefix + filename} alt={isZh ? zh : en} loading="lazy" /></div>
                  <div className="project-gallery-copy"><h3>{isZh ? zh : en}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container project-caption-band">
            <div className="eyebrow">{isZh ? '项目来源' : 'Project source'}</div>
            <div>
              <p>{isZh
                ? '图片来自 VIRTURA 公开项目档案中的机器人与机械臂段落；保留团队合作语境。'
                : 'Images are from the robot and mechanical-arm segments in VIRTURA’s published project archive; collective production context is retained.'}</p>
              <a className="text-link" href="https://virtura.space/work/ai-gala.html" target="_blank" rel="noreferrer">{isZh ? 'VIRTURA 项目页 ↗' : 'VIRTURA project page ↗'}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default ChinaAIGala
