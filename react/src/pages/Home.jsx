import Rehearsal from "../components/sections/Rehearsal"
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import SelectedWorks from '../components/sections/SelectedWorks'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { artistLinks } from '../data/artistProfile'
import { biography, languageCode, ui } from '../data/reading.js'
import { homeMainlineWorkIds as ids } from '../data/siteTaxonomy.js'
import { homeImages } from '../data/homeImages.js'
import edition from '../data/edition.js'
import writings from '../data/generated/writings'

function Contents({ sections, label }) {
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef(null)
  function dismiss(e) {
    if (e.key === 'Escape') {
      setExpanded(false)
      trigger.current?.focus()
    }
  }
  function go(id) {
    setExpanded(false)
    requestAnimationFrame(() => {
      const section = document.getElementById(id)
      section.tabIndex = -1
      section.focus({preventScroll:true})
      section.scrollIntoView({behavior:'instant'})
      history.replaceState(history.state,'','#/#'+id)
    })
  }
  return <div className="contents" onKeyDown={dismiss}>
    <button ref={trigger} type="button" aria-controls="contents-list" aria-expanded={expanded}
      className="r05-mobile-directory-toggle" onClick={() => setExpanded(!expanded)}>
      {label}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
    </button>
    <nav id="contents-list" aria-label={label} className={'r05-section-nav' + (expanded ? ' expanded' : '')}>
      {sections.map(([id, title]) =>
        <button key={id} type="button" onClick={() => go(id)}>{title}</button>)}
    </nav>
  </div>
}

function Reading({ t, language }) {
  const live = writings.filter(row => row.status==='published' && row.articlePath)
  const selected = ['moon-performance-review-2026','reactor-bpm-system-2026','entropy-two-screen-2026']
    .map(id=>live.find(row=>row.id===id)).filter(Boolean)
  const more = live.filter(row=>!selected.includes(row) && (row.featured || ['after-bpm-system-from-sync-to-work-2026','performable-music'].includes(row.id)))
  function note(row) {
    return <article key={row.id} className="home-research-note">
      <a href={row.publicationUrl || '/#/writing/'+(row.slug || row.id)}>
        <time>{row.date}</time><span lang={language}>{language==='zh' ? row.title : row.titleEn || row.title}</span><span aria-hidden="true">↗</span>
      </a>
    </article>
  }
  return <div className="reading-index">{selected.map(note)}
    <details className="research-more">
      <summary>{t('更多选文','更多選文','More texts','その他の文章','글 더 보기')} ({more.length})</summary>
      {more.map(note)}
    </details>
  </div>
}

export default function Home() {
  const { locale, language } = useLanguage()
  const t = ui(locale)
  const cv = '/works/selection/'+locale+'.html'
  const invite = '/works/invite/'+locale+'.html'
  const sections = [
    ['works',t('作品选辑','作品選輯','Selected works','作品選','주요 작품')],
    ['previous-works',t('现场与系列','現場與系列','Live works','ライブ作品','라이브 작품')],
    ['production',t('空间与影像','空間與影像','Space and image','空間と映像','공간과 영상')],
    ['about',t('关于我','關於我','About','プロフィール','작가 소개')],
    ['reading',t('写作','寫作','Writing','執筆','글')],
    ['artist-links',t('联系与平台','聯絡及平台','Contact','連絡先','연락처')],
  ]
  const name = t('钱誉文','錢譽文','Ewan Qian','銭誉文','Ewan Qian')
  const contact = t('演出与委托','演出及委約','Bookings and commissions','出演・制作のご依頼','공연 및 제작 문의')
  const pageTitle = name + ' · ' + t('视觉艺术与现场演出','視覺藝術與現場演出','Visual art and performance','映像とパフォーマンス','시각예술과 퍼포먼스')
  useEffect(() => {
    const prior = document.title
    document.title = pageTitle
    return () => { document.title = prior }
  },[pageTitle])
  function heading(index, label, url) {
    return <div className="folio-heading"><h2>{sections[index][1]}</h2>
      {url && <a href={url}>{label} ↗</a>}</div>
  }
  return <>
    <Header />
    <main className="folio" lang={languageCode(locale)}>
      <div className="r05-content">
        <section id="works">
          <div className="artist-mast editorial-work-heading">
            <h1>{name}</h1>
            <div className="editorial-intro-copy">
              <p>{t('视觉艺术家、现场视听表演者','視覺藝術家、現場視聽表演者','Visual artist and audiovisual performer','映像作家・オーディオビジュアルパフォーマー','시각예술가 · 오디오비주얼 퍼포머')}</p>
              <p>{t('上海　／　VIRTURA 联合发起人','上海　／　VIRTURA 聯合發起人','Shanghai, China　 /　 Co-founder of VIRTURA','上海　／　VIRTURA 共同創設者','상하이　 /　 VIRTURA 공동 창립자')}</p>
            </div>
          </div>
          <Rehearsal locale={locale} />
          <div className="opening-pair">
            <SelectedWorks ids={ids.slice(0,2)} locale={locale} opening />
          </div>
          <div className="lead-links">
            <a className="under" href="https://youtu.be/8OweyseJulI">{t('《月球》演出选段','《月球》演出精華','The Moon · Excerpt','「月」公演映像','달 · 공연 영상')}　04′ ↗</a>
            <a href={cv}>CV 2026 ↗</a>
            <a href={locale===language ? '/#/production#contact' : invite}>{contact} ↗</a>
          </div>
          <Contents sections={sections} label={t('本页目录','本頁目錄','Contents','目次','목차')}/>
        </section>
        <section id="previous-works">
          {heading(1,t('全部作品','全部作品','All works','作品一覧','전체 작품'),'/#/works')}
          <SelectedWorks ids={ids.slice(2,5)} locale={locale}/>
        </section>
        <section id="production">
          {heading(2,t('项目署名','項目鳴謝','Credits','クレジット','크레딧'),cv+'#credits')}
          <SelectedWorks ids={ids.slice(5)} locale={locale}/>
        </section>
        <section id="about">
          {heading(3,'CV 2026',cv)}
          <div className="bio-spread">
            <a href={edition.portrait}><img loading="lazy" src={homeImages[edition.portrait]} alt={name}/></a>
            <div><p>{biography[locale][0]}</p>
              <details><summary>{t('完整介绍','完整介紹','Full biography','プロフィール全文','소개 전문')}</summary>
                {biography[locale].slice(1).map(p=><p key={p}>{p}</p>)}
              </details>
              <nav><Link to="/cv">{t('履历与 PDF','履歷及 PDF','CV and PDFs','略歴・PDF','이력 및 PDF')} ↗</Link>
                <a download="Ewan-Qian.png" href={edition.portrait}>{t('艺术家肖像','藝術家肖像','Artist portrait','ポートレート','작가 사진')} ↓</a>
                <a href="/works/atlas.html">{t('个人图谱','個人圖譜','Personal Atlas','活動年表','활동 연표')} ↗</a>
              </nav>
            </div>
          </div>
        </section>
        <section id="reading" className="home-current-research">
          {heading(4,t('全部文章','全部文章','All texts','すべての文章','전체 글'),'/#/writing')}
          <Reading t={t} language={language}/>
        </section>
        <section id="artist-links">
          {heading(5,contact,invite)}
          <a className="mail" href="mailto:qianewan@gmail.com">qianewan@gmail.com ↗</a>
          <nav className="practice-index">
            <Link to="/production#live">{t('演出邀约','演出邀約','Live bookings','出演依頼','공연 섭외')} ↗</Link>
            <Link to="/production#studio">{t('舞台影像制作','舞台影像製作','Stage visuals','舞台映像制作','무대 영상 제작')} ↗</Link>
            <Link to="/production#space">{t('展览与工作坊','展覽及工作坊','Exhibitions and workshops','展示・ワークショップ','전시와 워크숍')} ↗</Link>
          </nav>
          <nav className="outposts">{artistLinks.map(a => <a key={a.url} href={a.url}>{a.label} ↗</a>)}</nav>
        </section>
      </div>
      <footer>
        <span>© Ewan Qian</span>
        <Link to="/archive">{t('档案','檔案','Archive','アーカイブ','아카이브')}</Link>
        <Link to="/production#field">{t('实地扫描','實地掃描','Field scans','現地スキャン','현장 스캔')}</Link>
        <Link to="/workshops">{t('工作坊','工作坊','Workshops','ワークショップ','워크숍')}</Link>
        <a href="/music/reawakening/">{t('音乐','音樂','Music','音楽','음악')}</a>
        <Link to="/apps">{t('应用','應用','Apps','アプリ','앱')}</Link>
        <a href="#/#works">↑</a>
      </footer>
    </main>
  </>
}
