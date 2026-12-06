import { artistLinks } from '../../data/artistProfile'
import { useLanguage } from '../../i18n/LanguageContext.jsx'

export default function ArtistLinks() {
  const { language } = useLanguage()
  const isZh = language === 'zh'
  return <section className="home-info-section artist-links-section" id="artist-links" aria-labelledby="artist-links-title">
    <div className="container home-info-grid">
      <div className="home-info-label" id="artist-links-title">{isZh ? '公开平台 / Links' : 'Links'}</div>
      <div className="artist-links-grid">
        {artistLinks.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="artist-link"><span><strong>{link.label}</strong><small>{isZh ? link.zh : link.en}</small></span><span aria-hidden="true">↗</span></a>)}
      </div>
    </div>
  </section>
}
