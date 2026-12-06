export const homeMainlineWorkIds = [
  "microwaves-shanghai-2026",
  "no-further-input-required",
  "drop-flow",
  "timer",
  "titan",
  "system-ersha-2026",
  "digital-garden-visual-2025",
  "china-ai-gala-2026"
]
export const homeGalleryWorkIds = []

export const galleryWorkIds = [
  'titan',
  'drop-flow',
  'timer',
  'digital-garden-visual-2025'
]

export const productionWorkIds = [
  'xtep-xdna22aw-visual-2022',
  'zcool-hp-live-2021',
  'titan',
  'kashiwa-band-visual-2025',
  'yujiayun-45ping-visual-2025',
  'rain-singapore-visual-2026',
  'vrplay-hackathon-visual-2025',
  'shanhaifusheng2-visual-2025',
  'digital-garden-visual-2025',
  'ar-shenzhen-resort-2022',
  'hallu-resonance-live-2024',
  'china-ai-gala-2026',
  'natgeo-crystal-2026',
  'system-ersha-2026'
]

export function pickWorksByIds(works, ids) {
  const byId = new Map(works.map((work) => [work.id, work]))
  return ids.map((id) => byId.get(id)).filter(Boolean)
}
