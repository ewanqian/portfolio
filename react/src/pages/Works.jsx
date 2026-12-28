import Header from '../components/layout/Header'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { cover, languageCode, publication, ui } from '../data/reading.js'
import selection from '../../../content/artist-selection.json'
import { homeMainlineWorkIds } from '../data/siteTaxonomy'
import { homeImages } from '../data/homeImages.js'

export default function Works() {
  const { locale } = useLanguage()
  const t = ui(locale)
  const cv = '/works/selection/'+locale+'.html'
  const groups = selection.readingGroups
  const covers = homeMainlineWorkIds.map(id=>cover(id,locale))
  return <>
    <Header/>
    <main className="folio catalogue" lang={languageCode(locale)}>
      <div className="artist-mast editorial-work-heading">
        <h1>{t('作品','作品','Works','作品','작품')}</h1>
        <a href={cv+'#credits'}>CV 2026　/　{t('项目署名','項目鳴謝','Credits','クレジット','크레딧')} ↗</a>
      </div>
      {groups.map(({id, title, items:rows})=>{
        const [first]=rows
        const image=covers.find(c=>c.id===first)
        const extra=id==='exhibit' ? selection.artworks.map(work=>[cv+'#digital-'+work.id,work.title[locale]])
          : id==='live' ? [['/works/mke-terminal.html','MKE Terminal']] : []
        return <section key={first} id={'series-'+first} className="catalogue-part">
          <div>
            <h2>{title[locale]}</h2>
            {image && <a href={image.url} tabIndex={-1}><img src={homeImages[image.src] || image.src} loading={id!=='av'?'lazy':'eager'} alt={image.title}/></a>}
          </div>
          <div>{rows.map(k=>{
            const row=publication(k,locale)
            return <article key={k} data-entry={k} id={k===first ? undefined : `series-${k}`}>
              <a href={row.url}><time>{!row.title.includes(row.year) && row.year}</time><span>{row.title}</span><span>↗</span></a>
              {k==='workshops' && <nav>{selection.items[k].links.map(item=><a key={item.url} href={item.url}>{item.title[locale]} ↗</a>)}</nav>}
            </article>
          })}
          {extra.map(([url,name])=><article key={url}><a href={url}><span/><span>{name}</span><span>↗</span></a></article>)}
          </div>
        </section>
      })}
      <footer><a href="/#/">← Ewan Qian</a><a href={cv}>CV 2026</a><a href="/#/archive">{t('完整档案','完整檔案','Archive','アーカイブ','아카이브')} ↗</a></footer>
    </main>
  </>
}
