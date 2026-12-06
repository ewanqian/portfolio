import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { artistProfile } from '../../data/artistProfile'

function ProfileDirections() {
  const { language } = useLanguage()
  return <section id="profile-directions" className="section"><div className="container"><h2 className="section-title">{language === 'en' ? 'Current practice' : '当前实践'}</h2><p className="section-intro">{artistProfile[language].bio}</p><p><a href="/works/cv.html">{language === 'en' ? 'Curriculum vitae' : '履历'} ↗</a></p></div></section>
}
export default ProfileDirections
