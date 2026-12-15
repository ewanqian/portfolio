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
          <Link to="/archive">{isZh ? '归档' : 'Archive'}</Link>
          <Link to="/cv">{isZh ? '履历与 PDF' : 'CV & PDFs'}</Link>
          <a href="/works/atlas.html">{isZh ? '个人图谱' : 'Atlas'}</a>
          <a href="/works/cabinet.html">{isZh ? '收藏室' : 'Cabinet'}</a>
          <a href="/works/timeline.html">{isZh ? '时间线' : 'Timeline'}</a>
          <Link to="/writing">{isZh ? '写作' : 'Writing'}</Link>
          <Link to="/" state={{ scrollTo: 'artist-links' }}>{isZh ? '公开平台' : 'Links'}</Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
