import { useState } from 'react'
import { address, alternate, enquiry } from '../data/enquiries.js'

function CopyAddress({ t }) {
  const [status, setStatus] = useState('copy')
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('copied')
    } catch {
      setStatus('failure')
    }
  }
  return <button type="button" aria-live="polite" onClick={copy}>{t[status]}</button>
}

const arrow = <span aria-hidden="true">↗</span>

// Shared by the multilingual React route and the script-free invitation readers.
export default function Studio({ t, edition, current, standalone = false }) {
  const root = standalone ? '../../' : '/'
  return <main className="studio" lang={t.lang} id="contact">
    <div className="studio-layout">
      <section id="personal">
        <div className="studio-byline">{t.name}　/　Studio</div>
        <h1>{t.title}</h1>
        <p>{t.scope}</p>
        <div className="studio-address">
          <a href={enquiry(t)}>{address} {arrow}</a>
          {!standalone && <CopyAddress t={t} key={t.lang}/>}
        </div>
        <p id="pricing">{t.brief}</p>
      </section>
      <section id="services" aria-label={t.personal}>
        {Object.entries(t.services).map(([id, [label, description]], i) =>
          <article key={id} id={id} className={current === '#' + id ? 'is-current' : undefined}>
            <a href={enquiry(t,id)}>
              <span className="studio-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
              <div><h2>{label}</h2><p>{description}</p></div>
              <span className="studio-action">{t.action} {arrow}</span>
            </a>
          </article>)}
      </section>
    </div>
    <div className="studio-layout studio-notes">
      <section id="team">
        <h2>{t.team}</h2>
        <p>{t.group}</p>
        <a href={enquiry(t,'team')}>{t.via} {arrow}</a>
        <a href="https://virtura.space/">VIRTURA {arrow}</a>
      </section>
      <section id="delivery">
        <h2>{t.delivery}</h2>
        <p>{t.planning}</p>
      </section>
    </div>
    <footer>
      <span>{t.backup}　<a href={'mailto:' + alternate}>{alternate}</a></span>
      <a href={root + '#/projects'}>{t.projectIndex} {arrow}</a>
      <a href={root + 'works/selection/' + edition + '.html'}>CV 2026 {arrow}</a>
    </footer>
  </main>
}
