import { secondary } from '../../data/siteMenu.js'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext.jsx'

function Footer() {
  const { language } = useLanguage()
  const isZh = language === 'zh'

  return (
    <footer className="footer">
      <div className="container footer-system-grid">
        <div>
          {isZh
            ? '© 钱誉文 / Ewan Qian'
            : '© Ewan Qian'}
        </div>
        <nav className="footer-system-links" aria-label={isZh ? '次级导航' : 'Secondary navigation'}>
          {secondary.map(([id,zh,en,path])=>path.startsWith('#')
            ? <Link key={id} to={path.slice(1)}>{isZh?zh:en}</Link>
            : <a key={id} href={'/'+path}>{isZh?zh:en}</a>)}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
