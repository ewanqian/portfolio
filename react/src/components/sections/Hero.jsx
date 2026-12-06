import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext.jsx'

import { artistProfile } from '../../data/artistProfile'

function Hero() {
  const { language } = useLanguage()
  const isZh = language === 'zh'
  const profile = artistProfile[language]

  return (
    <section className="editorial-intro" data-page-motion>
      <div className="container editorial-intro-grid">
        <h1 className="editorial-intro-name">
          <span>Ewan Qian</span>
          <span>钱誉文</span>
        </h1>

        <div className="editorial-intro-copy">
          <p>
            {profile.role} · {profile.team}
          </p>
          <p>{profile.short}</p>
          <div className="editorial-intro-meta">
            <span>Media Art</span>
            <span>Live Audiovisual</span>
            <span>Spatial Image</span>
          </div>
          <div className="editorial-intro-links">
            <Link to="/works">{isZh ? '代表作品' : 'Selected work'}</Link>
            <Link to="/profile">{isZh ? '个人资料' : 'Profile'}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
