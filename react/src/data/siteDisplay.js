import archiveDates from './generated/archiveDates.js'
import { archiveYear, archiveMonth, compareArchive } from './archiveChronology.mjs'
export { archiveYear }
export const recordArchiveMonth = item => archiveMonth(item, archiveDates)

const imagePathOverrides = {
  '/assets/home/featured-dropflow-hangzhou-biennale-scene.webp': '/portfolio/assets/home/featured-dropflow-main.webp',
  '/portfolio/assets/home/featured-dropflow-main.webp': '/portfolio/assets/home/featured-dropflow-main.webp',
  '/portfolio/assets/home/featured-timer-main.webp': '/portfolio/assets/home/timer-loading-access-2-poster.webp',
  '/portfolio/assets/home/featured-timer-visionpro.webp': '/portfolio/assets/home/timer-loading-access-2-poster.webp'
}

const imageIdOverrides = {
  'china-ai-gala-2026': '/assets/projects/china-ai-gala-2026/mechanical-arm.jpg',
  'natgeo-crystal-2026': '/assets/projects/natgeo-crystal-2026/space-lobby.jpg',
  'ar-shenzhen-resort-2022': '/portfolio/assets/web-candidates/ar-shenzhen-info-resort-sohu.webp',
  'babel-bottle': '/portfolio/assets/raw-library/event-2025-babel-bottle-new-media-artist-simulator-exhibition.webp',
  'can-festival': '/portfolio/assets/public-nodes/can-festival.webp',
  'drop-flow': '/portfolio/assets/home/hero-dropflow-ufo-2025.webp',
  'drop-flow-hangzhou-biennale': '/portfolio/assets/home/featured-dropflow-main.webp',
  'drop-flow-ufo-2025': '/portfolio/assets/raw-library/ufo-terminal-drop-flow-creation-camp.webp',
  'derive-dual-city-2024': '/portfolio/assets/raw-library/derive-dual-city-poster.webp',
  'digital-garden-visual-2025': '/portfolio/assets/digital-garden/digital-garden-xian-mixc-01.webp',
  'glance-thousand-install-2023': '/portfolio/assets/glance-thousand-2023/04-staircase-full-installation.jpg',
  'hallu-resonance-live-2024': '/portfolio/assets/raw-library/ewan-event-phantom-resonance.webp',
  'kashiwa': '/portfolio/assets/raw-picks/titan-bolive-clean-16x9.webp',
  'titan': '/portfolio/assets/raw-picks/titan-bolive-clean-16x9.webp',
  'kashiwa-band-visual-2025': '/portfolio/assets/raw-library/event-2025-can-festival-zhoushan-01.webp',
  'kashiwa-bo-live-shenzhen': '/portfolio/assets/raw-picks/titan-bolive-clean-16x9.webp',
  'lonely-av-live-2023': '/portfolio/assets/raw-library/event-2023-10-lonely-audiovisual-shanghai-broadcast-02.webp',
  'mke-terminal': '/portfolio/assets/mke-terminal/pdf-p02-01.webp',
  'new-media-artist-simulator-2025': '/portfolio/assets/raw-library/project-new-media-artist-simulator-main.webp',
  'ether-fragment-exhibit-2023': '/portfolio/works/ether-fragments/images/ether-fragment-1280.webp',
  'rain-singapore-visual-2026': '/portfolio/assets/rain-singapore/gallery/its-raining-wide-05.webp',
  'sre-realtime-liveset-2026': '/portfolio/assets/sre-realtime-liveset/sre-benchmark-all-visible.webp',
  'shanhaifusheng2-visual-2025': '/portfolio/assets/raw-library/floating-life-ii-performance.webp',
  'timer': '/portfolio/assets/home/timer-loading-access-2-poster.webp',
  'timer-loading-access-2-2024': '/portfolio/assets/home/timer-loading-access-2-poster.webp',
  'timer-series-visual-2024': '/portfolio/assets/home/timer-loading-access-2-poster.webp',
  'xtep-xdna22aw-visual-2022': '/portfolio/assets/xtep-xdna/xtep-selected-01.webp',
  'zcool-hp-live-2021': '/portfolio/assets/zcool-hp-g8/zcool-hp-g8-live-collage.webp',
  'vrplay-hackathon-visual-2025': '/portfolio/assets/raw-picks/vrplay-keynote-16x9.webp',
  'yujiayun-45ping-visual-2025': '/portfolio/assets/yujiayun-45ping/final-intro-wide/intro-40s-orange-organic.webp',
  'ufo-terminal': '/portfolio/assets/raw-library/ufo-terminal-drop-flow-creation-camp.webp'
}

export const homeNodeIds = [
  'drop-flow-hangzhou-biennale',
  'kashiwa-bo-live-shenzhen',
  'can-festival',
  'babel-bottle',
  'observation-and-symbiosis',
  'ufo-terminal'
]

export const nodeLinks = {
  'babel-bottle': '',
  'can-festival': '/works/projects/kashiwa-band-visual-2025.html',
  'drop-flow-hangzhou-biennale': '/works/drop-flow.html#biennale',
  'observation-and-symbiosis': '',
  'ufo-terminal': '/portfolio/works/drop-flow.html'
}

// Owner-rejected images stay archived but never render as a public cover.
export const rejectedCoverIds = new Set(["obs-symbiosis-2025","observation-and-symbiosis","observe-symbiosis-pingshan","observe-symbiosis-exhibit-2025","observe-symbiosis-workshop-2026","observe-symbiosis-k11-2023"])
export function getDisplayImage(item) {
  if (!item || rejectedCoverIds.has(item.id)) return null
  return imageIdOverrides[item.id] || imagePathOverrides[item.image] || item.image || null
}

// Prefer the published project path. Keep existing /portfolio entry points readable.
export function getWorkTargetUrl(work) {
  return originalWorkTarget(work).replace(/^\/portfolio\/(works\/|#\/)/, '/$1')
}

// Use the archive's permanent project records for projects whose source
// only supplied a repository file, a press release or an event rules page.
const productionRecords = {
  'kashiwa-band-visual-2025': 'kashiwa-band-visual-2025',
  'shanhaifusheng2-visual-2025': 'shanhaifusheng2-visual-2025',
  'vrplay-hackathon-visual-2025': 'vrplay-2025',
  'hallu-resonance-live-2024': 'illusion-resonance-2024',
}

function originalWorkTarget(work) {
  if (work?.id === 'drop-flow') return '/works/drop-flow.html#biennale'
  if (work?.id === 'system-ersha-2026') return '/works/system-ersha.html'
  if (work?.id === 'ar-shenzhen-resort-2022') return '/works/ar-shenzhen-2022.html'
  if (productionRecords[work?.id]) return '/works/projects/' + productionRecords[work.id] + '.html'
  if (work?.id === 'obs-symbiosis-2025') return '/works/observation-and-symbiosis.html'
  if (work?.id === 'xtep-xdna22aw-visual-2022') {
    return '/portfolio/#/projects/xtep-xdna'
  }

  if (work?.id === 'zcool-hp-live-2021') {
    return '/portfolio/#/projects/zcool-hp-g8'
  }

  if (work?.id === 'kashiwa' || work?.id === 'titan' || work?.id === 'kashiwa-bo-live-shenzhen') {
    return '/portfolio/works/titan.html'
  }

  if (work?.id === 'yujiayun-45ping-visual-2025') {
    return '/portfolio/#/projects/yujiayun-45m2'
  }

  if (work?.id === 'rain-singapore-visual-2026') {
    return '/portfolio/#/projects/rain-singapore'
  }

  if (work?.id === 'digital-garden-visual-2025') {
    return '/portfolio/#/projects/digital-garden'
  }

  const detailLink = work.links?.find((link) => link.url?.includes('/works/') || link.url?.startsWith('./works/'))
  const rawUrl = detailLink?.url || work.repoLink

  if (!rawUrl) {
    return ''
  }

  if (rawUrl.startsWith('https://ewanqian.site/')) return rawUrl.slice('https://ewanqian.site'.length)
  if (rawUrl.startsWith('./works/')) return `/portfolio/${rawUrl.slice(2)}`
  if (rawUrl.startsWith('/works/')) return `/portfolio${rawUrl}`
  return rawUrl.startsWith('./') ? `/${rawUrl.replace(/^\.\//, '')}` : rawUrl
}

export function getNodeTargetUrl(node) {
  return node.externalLink || nodeLinks[node.id] || ''
}

export function sortWorksForArchive(items) {
  return [...items].sort((a,b) => compareArchive(a, b, archiveDates))
}

export function sortNodesForArchive(items) {
  return [...items].sort((a,b) => compareArchive(a, b, archiveDates))
}
