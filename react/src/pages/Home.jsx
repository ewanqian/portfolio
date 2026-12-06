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
    ['reactor-bpm-system-2026','BPM System 2026 / REACTOR',zh?'音乐时间线、BPM 同步与现场控制实验。':'Experiments in timing, BPM sync and live control.'],
    ['entropy-two-screen-2026','ENTROPY — Atmospheric Escape',zh?'双屏幕现场视觉记录。':'Two-screen live visual documentation.'],
    ['performable-music','Performable Music',zh?'可表演音乐与视听控制实验。':'Experiments in playable music and audiovisual control.']
  ]
  return <section className="home-current-research" aria-labelledby="home-research-heading"><div className="container home-info-grid"><h2 className="home-info-label" id="home-research-heading">{zh?'研究与写作':'Research & writing'}</h2><div className="home-info-copy home-research-content"><div className="home-research-notes">{entries.map(([id,title,description])=><article key={id} className="home-research-note"><Link to={'/writing/'+id}>{title}</Link><p>{description}</p></article>)}</div><Link className="home-research-index-link" to="/writing">{zh?'全部文章':'All writing'} ↗</Link></div></div></section>
}
export default function Home() {
  return <><Header/><main className="editorial-home"><Hero/><SelectedWorks/><HomeInfo/><ArtistLinks/><CurrentResearch/></main><Footer/></>
}
