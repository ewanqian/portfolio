import { useState } from 'react'
import { getDisplayImage, rejectedCoverIds } from '../../data/siteDisplay'
import { editorialCovers } from '../../data/editorialCovers'

export default function WorkCover({ work, title, lazy = false, editorial = false }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const src = rejectedCoverIds.has(work.id) ? null : (editorial ? editorialCovers[work.id] || getDisplayImage(work) : getDisplayImage(work))
  if (!src || failedSrc === src) return null
  return <img src={src} alt={title} loading={lazy ? 'lazy' : 'eager'} decoding="async" onError={() => setFailedSrc(src)} />
}
