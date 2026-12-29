import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Writing from './pages/Writing.jsx'
import WritingDetail from './pages/WritingDetail.jsx'
import Projects from './pages/Projects.jsx'
import Production from './pages/Production.jsx'
import Archive from './pages/Archive.jsx'
import GaussianScenes from './pages/GaussianScenes.jsx'
import Works from './pages/Works.jsx'
import CV from './pages/CV.jsx'
import Workshops from './pages/Workshops.jsx'
import WorkshopSeries from './pages/WorkshopSeries.jsx'
import YuJiayun45m2 from './pages/YuJiayun45m2.jsx'
import RainSingapore from './pages/RainSingapore.jsx'
import KashiwaTitan from './pages/KashiwaTitan.jsx'
import DigitalGarden from './pages/DigitalGarden.jsx'
import NatGeoCrystal from './pages/NatGeoCrystal.jsx'
import ChinaAIGala from './pages/ChinaAIGala.jsx'
import CommissionedVisualProject from './pages/CommissionedVisualProject.jsx'
import TopologicalPlayground from './pages/TopologicalPlayground.jsx'
import Applications from './pages/Applications.jsx'
import MusicRelease from './pages/MusicRelease.jsx'
import MotionSystem from './motion/MotionSystem.jsx'
import './styles/global.css'
import './styles/home-system.css'
import './styles/navigation-adjustments.css'
import './styles/editorial-home.css'
import './styles/editorial-2026-dec.css'
import './pages/Edition.css'

const STATIC_WORK_SLUGS = {
  'drop-flow': true, 'timer': true, 'titan': true, 'kashiwa': true,
  'mke-terminal': true, 'sre-realtime-liveset': true, 'no-further-input-required': true,
}

function ErshaRedirect() {
  const base = window.location.pathname.startsWith('/portfolio/') ? '/portfolio' : ''
  const target = base + '/works/system-ersha.html'
  useEffect(() => { window.location.replace(target) }, [target])
  return <a href={target}>SYSTEM × 二砂包豪斯</a>
}

function App() {
  const location = useLocation()
  const { key, pathname, state, hash } = location
  useEffect(() => {
    const match = pathname.match(/^\/works\/([^/?#]+)/)
    if (!match) return
    const slug = decodeURIComponent(match[1]).replace(/\.html$/i, '')
    if (!STATIC_WORK_SLUGS[slug]) return
    const base = window.location.pathname.indexOf('/portfolio') === 0 ? '/portfolio' : ''
    window.location.replace(`${base}/works/${slug}.html${location.search}${hash}`)
  }, [pathname, location.search, hash])
  useEffect(() => {
    const targetId = state?.scrollTo || (['/', '/cv', '/production', '/projects'].includes(pathname) ? hash.slice(1) : null)
    const frame = window.requestAnimationFrame(() => {
      if (targetId) {
        const element = document.getElementById(targetId)
        if (element) {
          element.tabIndex = -1
          element.focus({ preventScroll: true })
          element.scrollIntoView({ behavior: 'instant', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [key, pathname, state, hash])
  return <MotionSystem routeKey={pathname}><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/works" element={<Works />} />
    <Route path="/profile" element={<Navigate to="/" replace state={{ scrollTo: 'about' }} />} />
    <Route path="/cv" element={<CV />} />
    <Route path="/workshops" element={<Workshops />} />
    <Route path="/workshops/:slug" element={<WorkshopSeries />} />
    <Route path="/writing" element={<Writing />} />
    <Route path="/writing/:slug" element={<WritingDetail />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/production" element={<Production />} />
    <Route path="/archive" element={<Archive />} />
    <Route path="/gaussian-scenes" element={<GaussianScenes />} />
    <Route path="/playground" element={<TopologicalPlayground />} />
    <Route path="/apps" element={<Applications />} />
        <Route path="/music/reawakening" element={<MusicRelease />} />
    <Route path="/projects/titan" element={<KashiwaTitan />} />
    <Route path="/projects/kashiwa-titan" element={<KashiwaTitan />} />
    <Route path="/projects/yujiayun-45m2" element={<YuJiayun45m2 />} />
    <Route path="/projects/rain-singapore" element={<RainSingapore />} />
    <Route path="/projects/digital-garden" element={<DigitalGarden />} />
    <Route path="/projects/natgeo-crystal" element={<NatGeoCrystal />} />
    <Route path="/projects/system-ersha" element={<ErshaRedirect />} />
    <Route path="/projects/china-ai-gala" element={<ChinaAIGala />} />
    <Route path="/projects/xtep-xdna22aw" element={<CommissionedVisualProject projectId="xtep" />} />
    <Route path="/projects/xtep-xdna" element={<CommissionedVisualProject projectId="xtep" />} />
    <Route path="/projects/zcool-hp-g8" element={<CommissionedVisualProject projectId="zcool" />} />
  </Routes></MotionSystem>
}
export default App
