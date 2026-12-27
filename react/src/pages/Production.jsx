import { useState } from 'react'
import { practice } from '../data/practice'
import { Link, useLocation } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import works from '../data/generated/works'
import { getDisplayImage, getWorkTargetUrl, sortWorksForArchive } from '../data/siteDisplay'
import { productionWorkIds, pickWorksByIds } from '../data/siteTaxonomy'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizeWork } from '../i18n/content.js'
import { display } from '../data/edition.js'
import './Production.css'

const featured = practice.map(item => item.work)
const catalogue = sortWorksForArchive(pickWorksByIds(works, productionWorkIds))
const address = 'qianewan@gmail.com'

function emailLink(person, zh) {
  const subject = person + (zh ? ' · 项目邀约' : ' · Project enquiry')
  const brief = zh
    ? '项目及合作内容\r\n\r\n日期与城市\r\n\r\n场地、屏幕或相关链接（如有）\r\n'
    : 'Project and scope\r\n\r\nDates and location\r\n\r\nVenue, screen details or links (optional)\r\n'
  return 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(brief)
}

function Contact({ zh }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus(zh ? '已复制邮箱' : 'Email copied')
    } catch {
      setStatus(zh ? '请选中邮箱地址复制' : 'Select the email address to copy it')
    }
  }
  return (
    <section className="commission-contact" id="contact" aria-label={zh ? '项目联系' : 'Get in touch'}>
      <div className="commission-pair">
        <div>
          <h2><a href={emailLink('Ewan Qian', zh)}>{zh ? '邀请钱誉文' : 'Invite Ewan Qian'} ↗</a></h2>
          <p>{zh ? '现场视觉、演唱会开场影片、建筑扫描与空间影像、工作坊。'
            : 'Live visuals, concert opening films, architectural scans, moving image commissions and workshops.'}</p>
        </div>
        <div>
          <h2><a href={emailLink('VIRTURA', zh)}>{zh ? '与 VIRTURA 合作' : 'Work with VIRTURA'} ↗</a></h2>
          <p>{zh ? '视听演出、沉浸式装置与联合创作。团队邀约由钱誉文接洽。'
            : 'Audiovisual performances, immersive installations and co-productions. Ewan handles enquiries for the collective.'}</p>
        </div>
      </div>
      <div className="commission-address">
        <a href={'mailto:' + address}>{address}</a>
        <button onClick={copy} type="button" aria-live="polite">{status || (zh ? '复制邮箱' : 'Copy email')}</button>
      </div>
      <p>{zh ? '来信请简单介绍项目、时间和地点。如有场地图、屏幕规格或预算范围，欢迎一并附上。'
        : 'A short description, dates and location are enough to start. A floor plan, screen specifications or a budget range can help.'}</p>
      <nav className="commission-languages" aria-label={zh ? '其他语言的合作简介' : 'Artist and booking information'}>
        {[['zh','zh-CN','简体中文'],['en','en','English'],['ja','ja','日本語'],['ko','ko','한국어'],['hk','zh-HK','繁中（香港）'],['tw','zh-TW','繁中（台灣）']].map(([slug, lang, label]) =>
          <a key={slug} lang={lang} href={'/works/invite/' + slug + '.html'}>{label}</a>)}
      </nav>
    </section>
  )
}

function ProjectExamples({ language }) {
  const zh = language === 'zh'
  const { hash } = useLocation()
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
        return <article key={item.id} id={item.id} className={hash === '#' + item.id ? 'is-current' : ''}>
          <h3 className="practice-title"><Link to={'/production#' + item.id}>{item[language]}</Link></h3>
          <a href={getWorkTargetUrl(work)}>
            <div className="commission-frame"><img src={row.cover || getDisplayImage(work)} alt="" loading="lazy" /></div>
            <h4>{row[language]} ↗</h4>
          </a>
          <p>{captions[work.id]}</p>
          <nav className="practice-examples" aria-label={item[language]}>
            {item.examples.map(([url, cn, en]) =>
              <a key={url} href={url}>{zh ? cn : en} <span aria-hidden="true">↗</span></a>)}
            <Link to="/production#contact">{item.action[zh ? 0 : 1]} ↑</Link>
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

function ProductionNotes({ zh }) {
  const items = [
    ['services', '合作方式', 'Ways to work together',
      '演出可以从一段音乐和舞台图开始。开场影片、曲目视觉和现场 VJ 可分别委托。展览与空间影像可先用一段样片比对屏幕比例、投影角度与观看距离。也可邀请钱誉文开展实时视觉与空间采集工作坊。',
      'For a concert, start with a track and a stage plan. Opening films, song visuals and live VJ sets can be commissioned separately. For installations, a short test can establish screen proportions, projection angles and viewing distances. Workshops cover live visuals and spatial capture.'],
    ['delivery', '交付与测试', 'Delivery and playback',
      '按现场播放系统约定分辨率、帧率与编码，可提供 4K、8K、60 fps 及多屏版本。常用格式包括 ProRes、H.264 和 H.265。穹顶、曲面屏与投影项目可安排预演、色彩和亮度测试。',
      'Resolution, frame rate and codec depend on the playback system. Options include 4K, 8K, 60 fps and separate screen feeds in ProRes, H.264 or H.265. Dome, curved-screen and projection projects can include previsualisation and on-site colour and brightness tests.'],
    ['pricing', '项目报价', 'Estimates',
      '报价取决于影像时长、屏幕数量、版本、排练和现场工作天数。初期可先约定一次预演或样片的范围，再确定完整制作计划。',
      'Estimates reflect running time, screen count, versions, rehearsals and days on site. A test sequence or previsualisation can be scoped separately before the full production.']
  ]
  return <section className="commission-section">
    <h2>{zh ? '制作安排' : 'Planning a project'}</h2>
    {items.map(([id, cn, en, body, translation]) => <div className="commission-note" key={id} id={id}>
      <h3>{zh ? cn : en}</h3>
      <p>{zh ? body : translation}</p>
    </div>)}
    <div className="commission-actions">
      <Link to="/production#contact">{zh ? '联系钱誉文与 VIRTURA' : 'Contact Ewan or VIRTURA'} ↑</Link>
      <a href="https://virtura.space/">VIRTURA ↗</a>
      <Link to="/#artist-links">{zh ? '公开平台' : 'Social links'} ↗</Link>
    </div>
  </section>
}

export default function Production() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  return <>
    <Header />
    <main className="page-production">
      <div className="container index-heading">
        <h1>{zh ? '演出与委托' : 'Bookings & commissions'}</h1>
        <nav>{[['projects','案例','Projects'],['field','实地扫描','Field scans'],['services','制作','Planning'],['contact','联系','Contact']].map(([id,cn,en]) =>
          <Link key={id} to={'/production#'+id}>{zh ? cn : en}</Link>)}</nav>
      </div>
      <div className="container commission-content">
        <Contact zh={zh} />
        <ProjectExamples language={language} />
        <FieldScans zh={zh} />
        <ProjectIndex language={language} />
        <ProductionNotes zh={zh} />
      </div>
    </main>
    <Footer />
  </>
}
