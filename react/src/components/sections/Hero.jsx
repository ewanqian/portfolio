import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { artistProfile } from '../../data/artistProfile'

export default function Hero() {
  const { language } = useLanguage()
  const profile = artistProfile[language]
  return <section className="editorial-intro" data-page-motion>
    <div className="container editorial-intro-grid">
      <h1 className="editorial-intro-name"><span>Ewan Qian</span><span lang="zh-CN">钱誉文</span></h1>
      <div className="editorial-intro-copy"><p>{profile.role}</p><p>{profile.team}</p></div>
    </div>
  </section>
}
