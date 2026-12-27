import { useState } from 'react'
import { getDisplayImage, rejectedCoverIds } from '../../data/siteDisplay'
import { homeImages } from '../../data/homeImages'
import { editorialCovers } from '../../data/editorialCovers'

export default function WorkCover({ work, title, lazy = false, editorial = false, preview = false }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const src = rejectedCoverIds.has(work.id) ? null : (editorial ? editorialCovers[work.id] || getDisplayImage(work) : getDisplayImage(work))
  if (!src || failedSrc === src) return null
  const image = preview && !failedSrc ? homeImages[src] || src : src
  return <img src={image} alt={title} loading={lazy ? 'lazy' : 'eager'} decoding="async" onError={() => setFailedSrc(image)} />
}
