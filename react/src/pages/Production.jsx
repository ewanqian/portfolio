import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import invitations from '../../../content/invitations.json'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Header from '../components/layout/Header'
import Projects from './Projects'
import Studio from './Studio'
import './Studio.css'

export default function Production() {
  const { locale } = useLanguage()
  const { hash } = useLocation()
  const t = invitations[locale]
  const legacyProject = ['#projects', '#field'].includes(hash)
  useEffect(() => {
    if (legacyProject) return
    const previous = document.title
    document.title = t.title + ' — ' + t.name
    return () => { document.title = previous }
  }, [t, legacyProject])

  if (legacyProject) return <Projects />
  return <>
    <Header studio />
    <Studio t={t} current={hash} edition={locale} />
  </>
}
