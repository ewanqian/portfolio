import { useState } from 'react'
import { getDisplayImage, rejectedCoverIds } from '../../data/siteDisplay'
import { editorialCovers } from '../../data/editorialCovers'

export default function WorkCover({ work, title, lazy = false, editorial = false }) {
  const [failed, setFailed] = useState(false)
  const src = rejectedCoverIds.has(work.id) ? null : (editorial ? editorialCovers[work.id] || getDisplayImage(work) : getDisplayImage(work))
  if (failed) return null
  if (work.coverMode === 'title' && !src) return <div className="editorial-title-cover" data-cover-mode="title"><span>2026 / INCLUSION</span><strong>{title}</strong><span>{title === work.title ? '展览记录 ↗' : 'Exhibition documentation ↗'}</span></div>
  if (!src) return null
  return <img src={src} alt={title} loading={lazy ? 'lazy' : 'eager'} decoding="async" onError={() => setFailed(true)} />
}
