import { getDisplayImage } from '../../data/siteDisplay'
import { editorialCovers } from '../../data/editorialCovers'

export default function WorkCover({ work, title, lazy = false, editorial = false }) {
  const src = editorial ? editorialCovers[work.id] || work.image : work.image
  if (work.coverMode === 'title' && !src) return <div className="editorial-title-cover" data-cover-mode="title"><span>2026 / INCLUSION</span><strong>{title}</strong><span>{title === work.title ? '展览记录 ↗' : 'Exhibition documentation ↗'}</span></div>
  return <img src={editorial ? src || getDisplayImage(work) : getDisplayImage(work)} alt={title} loading={lazy ? 'lazy' : 'eager'} decoding="async" />
}
