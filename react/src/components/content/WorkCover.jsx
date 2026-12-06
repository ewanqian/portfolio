import { getDisplayImage } from '../../data/siteDisplay'

export default function WorkCover({ work, title, lazy = false }) {
  if (work.coverMode === 'title') return <div className="editorial-title-cover" data-cover-mode="title"><span>WORK / {work.years}</span><strong>{title}</strong></div>
  return <img src={getDisplayImage(work)} alt={title} loading={lazy ? 'lazy' : undefined} />
}
