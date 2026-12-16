import archive from '../../../../assets/data/titan-tracks.json'

// Nine film links and nine original screenshots are different selections.
export default function TitanTracks({base, standalone=false}) {
  const asset = name => base + '/'+archive.asset_base+name
  const films = archive.tracks.filter(t=>t.mana || t.related_video)
  const other = archive.tracks.filter(t=>!films.includes(t))
  function card(t) {
    const film = t.mana || t.related_video
    const original = asset(t.original || t.cover)
    return <article className="track titan-track" key={t.id} id={'track-'+t.id} data-track-id={t.id}>
      <a className="tt-image" href={film || original} target="_blank" rel="noopener noreferrer">
        <img src={asset(film ? t.cover : t.preview)} alt={t.id+' · '+t.title+(film?' / MANA':' / PNG')} loading="lazy"/>
      </a>
      <h3><small>{t.id}</small>{t.title}</h3>
      <div className="tt-links">
        {film && <a href={film} target="_blank" rel="noopener noreferrer">{t.related_video?'CAN Festival · MANA':'MANA'} ↗</a>}
        {t.bilibili && <a href={t.bilibili}>Bilibili ↗</a>}
        {t.original && <a href={original}>PNG · {t.width} × {t.height}</a>}
        <a href={asset(t.cover)}>JPEG</a>
      </div>
    </article>
  }
  return <section id="historical-video-archive">
    <div id="titan-tracks" className="tt-heading">
      {standalone?<h1>Performance Archive</h1>:<h2>Performance Archive</h2>}
      <a href={standalone?'titan.html#historical-video-archive':base+'/works/titan-tracks.html'}>
        {standalone?'← TITAN':'逐曲浏览 / Track index ↗'}</a>
    </div>
    <p className="tt-caption">01–08　深圳 BO LIVE　 ·　09　舟山 CAN Festival</p>
    <div id="tracks" className="tt-grid">{films.map(card)}</div>
    <div className="tt-post">
      <div><h2>视觉原帧 / Stills</h2><p className="tt-caption">01–08 · 10　原始画面 / PNG</p></div>
      {other.map(card)}
      <div className="tt-index">{archive.tracks.filter(t=>t.original).map(t=>
        <a key={t.id} href={asset(t.original)}><span>{t.id}　{t.title}</span><span>↗</span></a>)}</div>
    </div>
    <section id="production-records" className="tt-production">
      <h2>排练、测试与制作 / Behind the performance</h2>
      <div className="tt-index">{archive.production.map(item =>
        <a key={item.bilibili} href={item.bilibili} target="_blank" rel="noopener noreferrer">
          <span>{item.title}</span><span>Bilibili ↗</span>
        </a>
      )}</div>
    </section>
  </section>
}
