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
    ['reactor-bpm-system-2026',zh?'从视频素材到实时演出控制系统':'From video clips to real-time performance control',zh?'BPM System 2026：以 REACTOR Opening Day 现场实践为例。':'BPM System 2026, based on the REACTOR Opening Day performance.'],
    ['entropy-two-screen-2026',zh?'如何组织双屏幕的现场影像':'Composing a two-screen visual world',zh?'ENTROPY — Atmospheric Escape 演出记录。':'Performance notes from ENTROPY — Atmospheric Escape.'],
    ['performable-music',zh?'可表演音乐：创作与实时控制':'Performable Music — composition and live control',zh?'进行中的音乐结构与视听控制研究。':'Ongoing research into musical structure and audiovisual control.']
  ]
  return <section className="home-current-research" aria-labelledby="home-research-heading"><div className="container home-info-grid"><h2 className="home-info-label" id="home-research-heading">{zh?'研究与写作':'Research & writing'}</h2><div className="home-info-copy home-research-content"><div className="home-research-notes">{entries.map(([id,title,description])=><article key={id} className="home-research-note"><Link to={'/writing/'+id}>{title}</Link><p>{description}</p></article>)}</div><Link className="home-research-index-link" to="/writing">{zh?'全部文章':'All writing'} ↗</Link></div></div></section>
}
export default function Home() {
  return <><Header/><main className="editorial-home"><Hero/><SelectedWorks/><HomeInfo/><ArtistLinks/><CurrentResearch/></main><Footer/></>
}
