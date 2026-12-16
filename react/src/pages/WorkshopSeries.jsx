import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import MarkdownReader from '../components/content/MarkdownReader.jsx'
import { getWorkshopSeries } from '../data/workshops'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function stripReadmeTitle(markdown = '') {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  let index = 0

  while (index < lines.length && !lines[index].trim()) index += 1
  while (index < lines.length && /^#{1,3}\s+/.test(lines[index].trim())) index += 1
  while (index < lines.length && !lines[index].trim()) index += 1

  return lines.slice(index).join('\n')
}

function WorkshopSeries() {
  const { slug } = useParams()
  const { language } = useLanguage()
  const isZh = language === 'zh'
  const series = getWorkshopSeries(slug)
  const readmePath = series?.readmePath || ''
  const buildMarkdown = series?.readmeMarkdown || ''
  const [runtimeMarkdown, setRuntimeMarkdown] = useState('')

  useEffect(() => {
    setRuntimeMarkdown('')

    if (!readmePath || buildMarkdown) return undefined

    const controller = new AbortController()
    const rawUrl = `https://raw.githubusercontent.com/ewanqian/portfolio/main/${readmePath}`

    fetch(rawUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`README fetch failed: ${response.status}`)
        return response.text()
      })
      .then(setRuntimeMarkdown)
      .catch((error) => {
        if (error.name !== 'AbortError') console.warn(error)
      })

    return () => controller.abort()
  }, [readmePath, buildMarkdown])

  if (!series) {
    return <Navigate to="/workshops" replace />
  }

  const isCurrentEdition = series.kind === 'current-edition'
  const markdown = stripReadmeTitle(buildMarkdown || runtimeMarkdown)

  return (
    <>
      <Header />
      <main className="page-workshop">
        <section className="section workshop-detail-hero">
          <div className="container workshop-detail-grid">
            <div>
              <Link className="eyebrow workshop-backlink" to="/workshops">
                ← {isZh ? '工作坊' : 'Workshops'}
              </Link>
              {isCurrentEdition && (
                <div className="workshop-current-badge">
                  {isZh ? '当前期次 / Current Edition' : 'Current Edition'}
                </div>
              )}
              <h1>{series.title[language]}</h1>
              {(series.date || series.time || series.format?.[language]) && (
                <div className="workshop-event-meta">
                  {series.date && <span>{series.date}</span>}
                  {series.time && <span>{series.time}</span>}
                  {series.format?.[language] && <span>{series.format[language]}</span>}
                </div>
              )}
            </div>
            <div>
              <p className="workshop-detail-lead">{series.short[language]}</p>
              <p>{series.premise[language]}</p>
              <div className="workshop-series-tags">
                {series.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              {series.githubUrl && (
                <a className="text-link" href={series.githubUrl} target="_blank" rel="noreferrer">
                  {isZh ? 'GitHub 原文 ↗' : 'Read on GitHub ↗'}
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container workshop-reader-shell">
            <div>
              {markdown ? (
                <MarkdownReader markdown={markdown} sourcePath={series.readmePath} />
              ) : (
                <div className="markdown-reader">
                  <h2>{isZh ? '课程资料' : 'Course materials'}</h2>
                  <p>{isZh ? '课程原文见上方 GitHub 链接。' : 'Read the workshop notes on GitHub using the link above.'}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default WorkshopSeries
