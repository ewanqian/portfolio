import { useEffect, useRef, useState } from 'react'
import { ui } from '../../data/reading.js'

const film = '/assets/home/rehearsal.mp4'

export default function Rehearsal({ locale }) {
  const t = ui(locale)
  const title = t('排练片段', '排練片段', 'Rehearsal', 'リハーサル映像', '리허설 영상')
  const watch = t('播放完整片段', '播放完整片段', 'Play full clip', '全編を再生', '전체 영상 재생')
  const dialog = useRef(null)
  const preview = useRef(null)
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const player = preview.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const network = navigator.connection
    let onScreen = false
    function sync() {
      if (motion.matches || network?.saveData || network?.effectiveType?.includes('2g')) {
        if (player.hasAttribute('src')) {
          player.removeAttribute('src')
          player.load()
        }
      } else if (!onScreen || document.hidden || dialog.current?.open) {
        player.pause()
      } else if (!player.ended) {
        if (!player.hasAttribute('src')) player.src = '/assets/home/rehearsal-preview.mp4'
        player.play().catch(() => {}) // The cover stays visible if autoplay is blocked.
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    observer.observe(player)
    motion.addEventListener('change', sync)
    network?.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
      network?.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [open])

  function play() {
    preview.current.pause()
    setFailed(false)
    dialog.current.showModal()
    setOpen(true)
  }

  return <div className="rehearsal">
    <button className="rehearsal-trigger" type="button" aria-haspopup="dialog" onClick={play}>
      <span className="rehearsal-cover">
        <video ref={preview} muted playsInline preload="none" aria-hidden="true"
          onPlaying={e => e.currentTarget.classList.add('playing')}
          onEmptied={e => e.currentTarget.classList.remove('playing')}/>
      </span>
      <span className="rehearsal-line"><span>{title}</span><span>{watch}　00:12　▶</span></span>
    </button>
    <dialog ref={dialog} aria-label={title} onClose={() => setOpen(false)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <div className="rehearsal-bar"><span>{title}</span>
        <button type="button" onClick={() => dialog.current.close()}>
          {t('关闭', '關閉', 'Close', '閉じる', '닫기')}　×
        </button>
      </div>
      {open && (failed ? <a href={film}>{watch} ↗</a> :
        <video src={film} aria-label={title} autoPlay muted playsInline controls onError={() => setFailed(true)}/>)}
    </dialog>
  </div>
}
