import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import writings from '../data/generated/writings'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { localizeWriting } from '../i18n/content.js'
import '../styles/writing-index.css'

// Public Writing is a reading library, not a backlog of editorial placeholders.
// An entry without a complete article is kept in content/writings for future work
// but is not rendered as a published article.
const PERFORMABLE_MUSIC_SERIES_NAME = 'Performable Music / 可表演音乐'

function byOrder(items) {
  return [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
}

function titleFor(item, language) {
  return language === 'en' ? (item.titleEn || item.title) : item.title
}

function summaryFor(item, language) {
  return language === 'en' ? (item.summaryEn || item.summary) : item.summary
}

function EditorialEntry({ item, language, featured = false, kind = '' }) {
  const destination = item.publicationUrl || `/writing/${item.slug || item.id}`
  const TitleLink = item.publicationUrl ? 'a' : Link
  const titleLinkProps = item.publicationUrl ? { href: destination } : { to: destination }
  return (
    <article className={featured ? 'writing-editorial-entry featured' : 'writing-editorial-entry'} data-writing-id={item.id} data-writing-status={item.status}>
      <div className="writing-editorial-index"><time dateTime={item.date}>{item.date}</time><span>{item.cover ? item.type : kind || item.type}</span>
        {item.cover && <TitleLink {...titleLinkProps} aria-label={titleFor(item, language)} tabIndex={-1}>
          <img loading="lazy" src={item.cover} alt=""/>
        </TitleLink>}
      </div>
      <div className="writing-editorial-content">
        <h3><TitleLink {...titleLinkProps}>{titleFor(item, language)} <span aria-hidden="true" className="writing-entry-arrow">↗</span></TitleLink></h3>
        <p>{summaryFor(item, language)}</p>
      </div>
    </article>
  )
}

function Writing() {
  const { language, locale } = useLanguage()
  const records = writings.map((writing) => localizeWriting(writing, language))
  const published = records.filter((item) => item.articlePath && item.status === 'published')
  const featured = byOrder(published.filter((item) => item.featured === true))
  const musicSeries = byOrder(published.filter((item) => item.series === PERFORMABLE_MUSIC_SERIES_NAME && item.featured !== true))
  const otherPublished = byOrder(published.filter((item) => item.featured !== true && item.series !== PERFORMABLE_MUSIC_SERIES_NAME))
  const research = byOrder(records.filter((item) => item.articlePath && item.status === 'draft' && item.category === 'research'))

  return (
    <>
      <Header />
      <main className="page-writing writing-edition">
        <header className="section writing-edition-intro">
          <div className="container">
            <h1>{language === 'en' ? 'Writing' : '写作'}</h1>
            <nav className="reading-crosslinks">
              <a href={'/works/selection/' + locale + '.html'}>CV 2026 ↗</a>
              <Link to="/#about">{language === 'en' ? 'About Ewan Qian' : '关于钱誉文'} ↗</Link>
            </nav>

          </div>
        </header>

        <section className="section writing-edition-featured" aria-labelledby="writing-featured-heading">
          <div className="container">
            <div className="writing-edition-section-heading">
              <h2 id="writing-featured-heading">{language === 'en' ? 'Selected writing' : '重点写作'}</h2>
              <span>{featured.length}</span>
            </div>
            <div className="writing-editorial-feature-grid">
              {featured.map((item) => (
                <EditorialEntry key={item.id} item={item} language={language} featured kind={item.id === 'sound-organization' ? (language === 'en' ? 'Book / Reader' : '读本') : item.id === 'scene-forge-reader-02' ? (language === 'en' ? 'Workshop / Reader' : '工作坊读本') : (language === 'en' ? 'Research / Field notes' : '实践研究')} />
              ))}
            </div>
          </div>
        </section>

        {musicSeries.length ? (
          <section className="section writing-edition-published" aria-labelledby="writing-music-series-heading">
            <div className="container">
              <div className="writing-edition-section-heading">
                <h2 id="writing-music-series-heading">{language === 'en' ? 'Performable Music / Research Series' : '可表演音乐 · 研究专题'}</h2>
                <span>{musicSeries.length}</span>
              </div>
              <p className="writing-edition-category-note">{language === 'en'
                ? 'Electronic music history, artist lineages, composition studies and a human–agent studio practice.'
                : '从电子音乐的历史与方法，到艺术家谱系、16 首实验专辑和 Agent 协作制作练习。涵盖音乐认知、作曲语法与实际软件能力的研究文章。'}</p>
              <div className="writing-editorial-list">
                {musicSeries.map((item) => <EditorialEntry key={item.id} item={item} language={language} kind={language === 'en' ? 'Music research' : '音乐研究'} />)}
              </div>
            </div>
          </section>
        ) : null}

        {otherPublished.length ? (
          <section className="section writing-edition-published" aria-labelledby="writing-published-heading">
            <div className="container">
              <div className="writing-edition-section-heading">
                <h2 id="writing-published-heading">{language === 'en' ? 'Published writing' : '已发表文章'}</h2>
                <span>{otherPublished.length}</span>
              </div>
              <div className="writing-editorial-list">
                {otherPublished.map((item) => <EditorialEntry key={item.id} item={item} language={language} kind={language === 'en' ? item.type : (item.category === 'field-note' ? '现场笔记' : item.category === 'essay' ? '文章' : '研究')} />)}
              </div>
            </div>
          </section>
        ) : null}

        {research.length ? (
          <section className="section writing-edition-research" aria-labelledby="writing-research-heading">
            <div className="container">
              <div className="writing-edition-section-heading">
                <h2 id="writing-research-heading">{language === 'en' ? 'Research in progress' : '研究草案'}</h2>
                <span>{research.length}</span>
              </div>
              <p className="writing-edition-category-note">{language === 'en'
                ? 'Proposals and evolving research models, presented separately from completed articles.'
                : '尚在发展的提案与方法模型，单独归档，不与已完成的文章混为一类。'}</p>
              <div className="writing-editorial-list">
                {research.map((item) => (
                  <EditorialEntry key={item.id} item={item} language={language}
                    kind={language === 'en' ? 'Research in progress' : '研究进行中'} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  )
}

export default Writing
