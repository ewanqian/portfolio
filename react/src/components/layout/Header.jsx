import { languages, languageCode } from '../../data/reading.js'
import { primary } from '../../data/siteMenu.js'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext.jsx'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const location = useLocation()
  const { language, locale, setLanguage } = useLanguage()
  const regional = ['/', '/works'].includes(location.pathname)
  const edition = regional ? locale : language
  const captions = {
    hk:['作品','關於我','CV 2026','合作','寫作','檔案','圖譜'],
    ja:['作品','プロフィール','CV 2026','ご依頼','執筆','アーカイブ','年表'],
    ko:['작품','작가 소개','CV 2026','협업 문의','글','아카이브','연표'],
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.key])

  useEffect(() => {
    if (!menuOpen) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggle.current?.focus()
      } else if (!header.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [menuOpen])

  const routeNavItems = primary.map(([id,zh,en,path], index)=>({
    id, label:captions[edition]?.[index] || (language==='en'?en:zh),
    ...(path.startsWith('#') ? {to:path.slice(1)} : {href:'/'+path}),
    ...(id==='cv'?{href:'/works/selection/' + locale + '.html'}:{}),
    ...(id==='production' && regional && !['zh','en'].includes(edition)?{href:'/works/invite/' + edition + '.html'}:{}),
    ...(id==='work'?{activeOn:['/works','/projects']}:id==='archive'?{activeOn:['/archive','/gaussian-scenes']}:{}),
    ...(id==='about'?{to:'/',state:{scrollTo:'about'}}:{})
  }))

  return (
    <header ref={header} className={regional ? "topbar folio-head" : "topbar"} lang={languageCode(edition)}>
      <div className="container topbar-inner">
        <NavLink to="/" end className="brand" onClick={() => setMenuOpen(false)}>
          Ewan Qian / {edition === 'hk' ? '錢譽文' : '钱誉文'}
        </NavLink>
        <div className="topbar-actions">
          {regional ? <div className="folio-language">
            <div role="group" aria-label="Language">
              {languages.map(([id,code,label]) => <button key={id} type="button" lang={code}
                aria-pressed={id===locale} onClick={() => setLanguage(id)}>{label}</button>)}
            </div>
            <select value={locale} aria-label="Language" onChange={event => setLanguage(event.target.value)}>
              {languages.map(([id,code,label]) => <option key={id} lang={code} value={id}>{label}</option>)}
            </select>
          </div> : <div
            className="language-toggle"
            role="group"
            aria-label={language === 'en' ? 'Language switcher' : '语言切换'}
          >
            <button
              type="button"
              className={`language-toggle-option ${language === 'zh' ? 'active' : ''}`.trim()}
              aria-pressed={language === 'zh'}
              onClick={() => setLanguage('zh')}
            >
              中
            </button>
            <button
              type="button"
              className={`language-toggle-option ${language === 'en' ? 'active' : ''}`.trim()}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>}
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            id="menuToggle"
            ref={toggle}
            aria-label={
              language === 'en' ? (menuOpen ? 'Close menu' : 'Open menu') : menuOpen ? '收起菜单' : '展开菜单'
            }
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
        <nav
          className={`nav ${menuOpen ? 'open' : ''}`}
          id="site-nav"
          aria-label={language === 'en' ? 'Primary' : '主导航'}
        >
          {routeNavItems.map((item) => {
            const isActive =
              item.href || item.id === 'about'
                ? false
                : item.activeOn
                  ? item.activeOn.some((path) => location.pathname.startsWith(path))
                  : location.pathname === item.to

            return item.href ? (
              <a key={item.id} href={item.href} className="nav-link" onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ) : (
              <Link
                key={item.id}
                to={item.to}
                state={item.state}
                className={`nav-link ${isActive ? 'active' : ''}`.trim()}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export default Header
