import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export const LANGUAGE_STORAGE_KEY = 'portfolio-lang'

function detectBrowserLanguage() {
  if (typeof navigator === 'undefined') {
    return 'zh'
  }

  return navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'zh'
  }

  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)

    if (savedLanguage === 'zh' || savedLanguage === 'en') {
      return savedLanguage
    }
  } catch {
    return detectBrowserLanguage()
  }

  return detectBrowserLanguage()
}

function applyDocumentLanguage(lang) {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
  document.documentElement.dataset.siteLang = lang
}

const LanguageContext = createContext(null)

function initialEdition() {
  const base = getInitialLanguage()
  try {
    const saved = localStorage.getItem('portfolio-edition')
    if (saved && ['zh','hk','en','ja','ko'].includes(saved) && base === siteLanguage(saved)) return saved
    if (localStorage.getItem(LANGUAGE_STORAGE_KEY)) return base
  } catch { return base }
  const locale = navigator.language.toLowerCase()
  if (/^zh-(hant|mo|hk|tw)/.test(locale)) return 'hk'
  if (/^(ja|ko)(-|$)/.test(locale)) return locale.slice(0,2)
  return base
}

// The legacy archive has two translations. Keep its language separate from
// the reader's choice of regional edition on the home page and in the CV.
const siteLanguage = locale => ['zh','hk'].includes(locale) ? 'zh' : 'en'

export function LanguageProvider({ children }) {
  const [locale, setLanguageState] = useState(initialEdition)
  const language = siteLanguage(locale)

  useEffect(() => {
    applyDocumentLanguage(language)

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
      localStorage.setItem('portfolio-edition', locale)
    } catch {
      return
    }
  }, [language, locale])

  const value = useMemo(() => ({
    language, locale,
    isChinese: language === 'zh',
    setLanguage: setLanguageState,
    toggleLanguage: () => setLanguageState(language === 'zh' ? 'en' : 'zh')
  }), [language, locale])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)

  if (!value) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }

  return value
}

export function pickLanguage(language, zh, en) {
  return language === 'en' ? en : zh
}

export function initializeDocumentLanguage() {
  applyDocumentLanguage(getInitialLanguage())
}
