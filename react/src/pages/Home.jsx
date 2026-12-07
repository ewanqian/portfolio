import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import SelectedWorks from '../components/sections/SelectedWorks'
import ArtistLinks from '../components/sections/ArtistLinks'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { artistProfile } from '../data/artistProfile'

function HomeInfo() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  return <section className="home-info-section" id="about" aria-labelledby="about-title">
    <div className="container home-info-grid">
      <h2 className="home-info-label" id="about-title">{zh ? '关于' : 'About'}</h2>
      <div className="home-info-copy"><p>{artistProfile[language].bio}</p><div className="home-info-links"><Link to="/cv">CV</Link><Link to="/archive">{zh ? '完整档案' : 'Archive'}</Link><a href="/works/atlas.html">{zh ? '图谱' : 'Atlas'}</a><Link to="/writing">{zh ? '写作' : 'Writing'}</Link><Link to="/workshops">{zh ? '工作坊' : 'Workshops'}</Link></div></div>
    </div>
  </section>
}
function CurrentResearch() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  const entries = [
    ['reactor-bpm-system-2026',zh?'BPM System 2026｜从视频素材到实时演出控制系统':'BPM System 2026 — From Video Clips to Realtime Performance Control',zh?'REACTOR Opening 现场实践：DJ 波形、BPM、相位和 Cue。':'REACTOR Opening: DJ waveforms, BPM, phase and cueing.'],
    ['entropy-two-screen-2026',zh?'ENTROPY — Atmospheric Escape：双屏幕的视觉世界':'ENTROPY — Atmospheric Escape: A Two-Screen Visual World',zh?'超宽主屏与顶部屏幕的视觉组织。':'Visual composition across an ultra-wide display and ceiling screen.'],
    ['performable-music',zh?'Performable Music / 可表演音乐':'Performable Music',zh?'研究提案 · 音乐结构与实时控制实验。':'Research proposal · musical structure and real-time control.']
  ]
  return <section id="reading" className="home-current-research r05-section" aria-labelledby="home-research-heading"><div className="container home-info-grid"><h2 className="home-info-label" id="home-research-heading">{zh?'写作与研究':'Writing & research'}</h2><div className="home-info-copy home-research-content"><div className="home-research-notes">{entries.map(([id,title,description])=><article key={id} className="home-research-note"><Link to={'/writing/'+id}>{title}</Link><p>{description}</p></article>)}</div><Link className="home-research-index-link" to="/writing">{zh?'全部文章':'All writing'} ↗</Link></div></div></section>
}
function HomeDirectory(){
  const [expanded,setExpanded]=useState(false);
  const {language}=useLanguage();const zh=language==='zh';
  const entries=[['works',zh?'近期作品':'Recent works'],['reading',zh?'写作与研究':'Writing & research'],['previous-works',zh?'早期作品':'Earlier works'],['production',zh?'合作制作':'Production'],['about',zh?'关于':'About'],['artist-links',zh?'公开平台':'Links']];
  function go(id){setExpanded(false);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start',behavior:'auto'}));}
  return <aside className={"r05-directory"+(expanded?" is-expanded":"")}><Hero/><button type="button" className="r05-mobile-directory-toggle" aria-expanded={expanded} aria-controls="r05-directory-body" onClick={()=>setExpanded(v=>!v)}>{zh?"本页目录":"On this page"}<span aria-hidden="true">{expanded?"−":"+"}</span></button><div id="r05-directory-body"><nav aria-label={zh?'首页目录':'On this page'} className="r05-section-nav"><span>{zh?'本页目录':'On this page'}</span>{entries.map(([id,label])=><button key={id} type="button" onClick={()=>go(id)}>{label}</button>)}</nav><div className="r05-directory-links"><Link to="/archive">{zh?'完整档案':'Archive'} ↗</Link><Link to="/cv">CV ↗</Link><Link to="/workshops">{zh?'工作坊':'Workshops'} ↗</Link><Link to="/gaussian-scenes">{zh?'空间样本':'Spatial studies'} ↗</Link><Link to="/apps">{zh?'应用与实验':'Apps & experiments'} ↗</Link></div></div></aside>;
}
export default function Home() {
  return <><Header/><main className="editorial-home r05-home"><div className="r05-shell"><HomeDirectory/><div className="r05-content"><SelectedWorks part="recent"/><CurrentResearch/><SelectedWorks part="earlier"/><SelectedWorks part="production"/><HomeInfo/><ArtistLinks/></div></div></main><Footer/></>;
}
