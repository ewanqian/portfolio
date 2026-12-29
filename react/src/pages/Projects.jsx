import { practice } from '../data/practice'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import works from '../data/generated/works'
import { getDisplayImage, getWorkTargetUrl, sortWorksForArchive } from '../data/siteDisplay'
import { productionWorkIds, pickWorksByIds } from '../data/siteTaxonomy'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizeWork } from '../i18n/content.js'
import { display } from '../data/edition.js'
import './Projects.css'

const featured = practice.map(item => item.work)
const catalogue = sortWorksForArchive(pickWorksByIds(works, productionWorkIds))

function ProjectExamples({ language }) {
  const zh = language === 'zh'
  const captions = {
    titan: zh
      ? '与柏大辅、村田有希合作。线条从钢琴前的折角纱幕延伸至乐手身后的透明屏。'
      : 'For KASHIWA Daisuke and Yuki Murata’s performance, projected lines extended from angled scrims in front of the piano to a transparent screen behind the musicians.',
    'china-ai-gala-2026': zh
      ? '与 VIRTURA 合作，为开场秀制作机器人影像与机械臂视觉。'
      : 'Working with VIRTURA, Ewan created robot imagery and mechanical arm visuals for the opening show.',
    'system-ersha-2026': zh
      ? '为《时间是空间恒久的观察者》采集郑州二砂包豪斯厂房的空间数据，完成三维重建及部分视觉制作。'
      : 'Ewan scanned the Ersha Bauhaus factory in Zhengzhou, reconstructed the building and produced part of the 3D imagery for SYSTEM’s film.',
  }
  return <section id="projects" className="commission-section">
    <h2>{zh ? '合作选录' : 'Selected commissions'}</h2>
    <div className="commission-highlights">
      {practice.map(item => {
        const work = works.find(w => w.id === item.work)
        const row = display(work.id)
        return <article key={item.id}>
          <h3 className="practice-title">{item[language]}</h3>
          <a href={getWorkTargetUrl(work)}>
            <div className="commission-frame"><img src={row.cover || getDisplayImage(work)} alt="" loading="lazy" /></div>
            <h4>{row[language]} ↗</h4>
          </a>
          <p>{captions[work.id]}</p>
          <nav className="practice-examples" aria-label={item[language]}>
            {item.examples.map(([url, cn, en]) =>
              <a key={url} href={url}>{zh ? cn : en} <span aria-hidden="true">↗</span></a>)}
            <Link to={'/production#' + item.id}>{item.action[zh ? 0 : 1]} ↗</Link>
          </nav>
        </article>
      })}
    </div>
  </section>
}

function FieldScans({ zh }) {
  return <section className="commission-section" id="field">
    <h2>{zh ? '实地扫描 · 东京' : 'Field scans · Tokyo'}</h2>
    <div className="commission-pair">
      {[
        ['shibuya-sakura-stage', '涩谷 Sakura Stage', 'Shibuya Sakura Stage'],
        ['tokyo-tower-garden', '东京塔附近的花园', 'Garden near Tokyo Tower'],
      ].map(([id, cn, en]) => {
        const src = '/assets/field-studies/' + id
        return <figure key={id}>
          <a href={src + '.webp'}>
            <img src={src + '-720.webp'} width="720" height="720" loading="lazy" alt={zh ? cn + '，点云影像' : en + ', point cloud rendering'} />
          </a>
          <figcaption>{zh ? cn : en}　/　2025</figcaption>
        </figure>
      })}
    </div>
    <p>{zh ? '扫描与点云影像　钱誉文' : 'Scans and point cloud images by Ewan Qian'}</p>
    <div className="commission-actions">
      <a href="/works/field-studies-tokyo/">{zh ? '东京实地扫描 · 六幅' : 'Field Studies · Tokyo · Six views'} ↗</a>
      <a href="/works/atlas/scene-gaussian-scene-shinjuku-greenhouse.html">{zh ? '新宿御苑温室 · 扫描档案' : 'Shinjuku Gyoen greenhouse · Scan record'} ↗</a>
      <Link to="/gaussian-scenes">{zh ? '三维场景库' : '3D scene archive'} ↗</Link>
    </div>
  </section>
}

function ProjectIndex({ language }) {
  const zh = language === 'zh'
  const rows = catalogue.filter(w => !featured.includes(w.id)).map(work => {
    const local = localizeWork(work, language)
    return [local.years, display(work.id)?.[language] || local.title, getWorkTargetUrl(work)]
  })
  const credits = [
    ['2026',zh ? '同济大学 · DigitalFUTURES 闭幕演出，与 RÖ 合作' : 'DigitalFUTURES · Closing set with RÖ','/works/records/live-029-2026.html'],
    ['2026','Found Video VJ Battle Royale · Round 8','/works/records/live-030-2026.html'],
    ['2026', zh ? '观池 · 情感容器构建工作坊' : 'Emotional Containers · Workshop with Shen Xuan','/works/records/workshops-040-2026.html'],
    ['2026',zh ? '《观察与共生》 · 愚见观池艺术空间' : 'Observation and Symbiosis · Shanghai','/works/records/exhibitions-009-2026.html'],
    ['2025',zh ? '西岸漩心 · Round a Clock' : 'Round a Clock · Shanghai','/works/projects/westbund-ambient-visual-2025.html'],
    ['2024','@onefive · ChocoLove / ショコラブ','/works/onefive-semicolonc.html#chocolove'],
    ['2023',zh ? '@onefive · Overground · 东京' : '@onefive · Overground · Tokyo','/works/onefive-semicolonc.html#overground'],
    ['2023',zh ? '@onefive · Underground · 大阪' : '@onefive · Underground · Osaka','/works/onefive-semicolonc.html#underground'],
    ['2023',zh ? 'VIRTURA 2114 数字太空港 · 虚拟空间设计' : 'VIRTURA 2114 Spaceport · Virtual environment design','/works/vaoe.html#spaceport'],
    ['2022',zh ? '谢欣舞蹈剧场 ·《四相》《汞》' : 'Xie Xin Dance Theatre · Four Phases / Mercury','/works/records/production-056-2022.html'],
  ]
  return <section className="commission-section">
    <h2>{zh ? '更多合作与现场' : 'More collaborations and live sets'}</h2>
    <div className="commission-index">
      {[...rows, ...credits].sort((a,b) => parseInt(b[0]) - parseInt(a[0])).map(([year, title, href]) =>
        <a key={href} href={href}><span>{year}</span><span>{title}</span><span aria-hidden="true">↗</span></a>)}
    </div>
    <div className="commission-actions">
      <Link to="/archive">{zh ? '完整档案' : 'Archive'} ↗</Link>
      <Link to="/cv">{zh ? '履历与署名' : 'CV and credits'} ↗</Link>
      <Link to="/workshops">{zh ? '工作坊' : 'Workshops'} ↗</Link>
    </div>
  </section>
}

export default function Projects() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  return <>
    <Header />
    <main className="page-production">
      <div className="container index-heading">
        <h1>{zh ? '制作项目' : 'Production projects'}</h1>
        <nav>
          <Link to="/projects#projects">{zh ? '案例' : 'Projects'}</Link>
          <Link to="/projects#field">{zh ? '实地扫描' : 'Field scans'}</Link>
          <Link to="/production#contact">{zh ? '合作与委托' : 'Enquiries'} ↗</Link>
        </nav>
      </div>
      <div className="container commission-content">
        <ProjectExamples language={language} />
        <FieldScans zh={zh} />
        <ProjectIndex language={language} />
      </div>
    </main>
    <Footer />
  </>
}
