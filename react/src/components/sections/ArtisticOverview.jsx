import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { artistProfile } from '../../data/artistProfile'

function ArtisticOverview() {
  const { language } = useLanguage()
  return <section id="artistic-overview" className="section"><div className="container"><h2 className="section-title">{language === 'en' ? 'Practice' : '创作实践'}</h2><p className="section-intro">{artistProfile[language].bio}</p></div></section>
}
export default ArtisticOverview
