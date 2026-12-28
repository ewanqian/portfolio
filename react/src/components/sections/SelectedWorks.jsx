import { cover, publication, ui } from '../../data/reading.js'
import { homeMainlineWorkIds } from '../../data/siteTaxonomy.js'
import { homeImages } from '../../data/homeImages.js'

function supplements(key, locale) {
  const t = ui(locale)
  const link = k => {
    const { url, title } = publication(k,locale)
    return [url,title]
  }
  switch (key) {
    case 'drop-biennale': return [
      link('sre'), link('drop-719'), link('drop-camp'),
      link('drop-cloud'),
    ]
    case 'reactor': return [link('urkl'), link('entropy'), link('waves'), [link('argy')[0],'ARGY presents NEWORLD · HERO DOME']]
    case 'ersha': return [link('glance'), ['/works/field-studies-tokyo/',t('东京 · 实地扫描','東京 · 實地掃描','Tokyo · Field studies','東京・現地スキャン','도쿄 · 현장 스캔')]]
    case 'inclusion': return [link('tundra'), link('crystal')]
    case 'ai-gala': return [link('yu-45'),link('onefive'),link('xtep')]
    case 'garden': return [['/#/workshops',link('workshops')[1]]]
    case 'spaceport': return [
      ['/works/vaoe.html#balloon',t('太空气球','太空氣球','Balloon Live Space','Balloon Live Space','Balloon Live Space')],
      ['/works/vaoe.html#avatar','EwanCodeTalker · VRChat'],
      ['/works/ether-fragments/',t('以太碎片','以太碎片','Ether Fragments','エーテルの断片','에테르 조각')],
      ['/works/vaoe.html',t('虚拟航线 · 个展','虛擬航線 · 個展','Virtual Airlines · Solo exhibition','バーチャル・エアラインズ 個展','가상 항로 · 개인전')],
      ['/works/selection/'+locale+'.html#digital-net','NET'],
    ]
    default: return []
  }
}

export default function SelectedWorks({ ids = homeMainlineWorkIds, locale, opening = false }) {
  return <div className="folio-grid">
    {ids.map(id => {
      const work = cover(id, locale)
      const links = supplements(work.id,locale)
      return <article className="editorial-work-card" data-work-id={id} key={id}>
        <a className="plate" href={work.url}>
          <img src={homeImages[work.src] || work.src} alt="" loading={opening ? "eager" : "lazy"} fetchPriority={opening ? "high" : "auto"} decoding="async" />
          <h3>{work.title}<span aria-hidden="true">↗</span></h3>
        </a>
        <div>{work.note && <p className="plate-title">{work.note}</p>}<p>{work.year && !work.title.includes(work.year) && <time>{work.year}</time>}{work.caption}{opening && work.id==='moon' && <>　/　{ui(locale)('音乐','音樂','Music','音楽','음악')}　Izel Yang</>}</p></div>
        {links.length > 0 && <nav aria-label={work.title}>{links.map(([href,title]) =>
          <a key={href} href={href}>{title} <span aria-hidden="true">↗</span></a>)}</nav>}
      </article>
    })}
  </div>
}
