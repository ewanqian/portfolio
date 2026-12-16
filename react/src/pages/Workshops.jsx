import { Link } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { workshopSeries } from '../data/workshops'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Workshops() {
  const { language } = useLanguage()
  const zh = language === 'zh'
  const delivered = workshopSeries
    .filter((series) => series.kind === 'past-edition' && series.publicVisibility !== 'archive')
    .sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <Header />
      <main className="page-workshops">
        <div className="container">
          <div className="index-heading">
            <h1>{zh ? '工作坊与教学资料' : 'Workshops & teaching materials'}</h1>
          </div>
          {delivered.map((series) => (
            <article className="workshop-line" key={series.slug}>
              <div>
                <time dateTime={series.date}>{series.date}</time>
                <p>{series.format?.[language]}</p>
              </div>
              <div>
                <h2>
                  <Link to={'/workshops/' + series.slug}>{series.title[language]} ↗</Link>
                </h2>
                <p>{series.short[language]}</p>
                <Link className="text-link" to={'/workshops/' + series.slug}>
                  {zh ? '课程记录与资料' : 'Workshop notes & materials'}
                </Link>
              </div>
            </article>
          ))}
          <section className="workshop-line">
            <div>{zh ? '教学研究' : 'Teaching research'}</div>
            <div>
              <h2>{zh ? '极简输入实验室' : 'Minimal Input Lab'}</h2>
              <p>
                {zh
                  ? '场景铸造 Reader、演出 Copilot 与视听原型实验。'
                  : 'Scene Forge Reader, Show Copilot and audiovisual prototyping.'}
              </p>
              <a
                className="text-link"
                href="https://github.com/ewanqian/portfolio/tree/main/workshops/minimal-input-lab"
              >
                {zh ? '研究与课程档案' : 'Research & teaching archive'} ↗
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
