import { useEffect } from 'react'
import '../landing.css'
import './privacy.css'
import { CONTACT_EMAIL, PRIVACY } from '../config.js'
import { SiteFooter, SiteHeader } from '../shared.jsx'
import en from './copy.en.js'
import vi from './copy.vi.js'

// rotexai.com/privacy/: the privacy policy, linked from the Google sign-in consent screen and the site footer
// (aos docs/specs/261201-social-sign-in.md). Vietnamese by default, English at ?lang=en; the text lives in copy.*.js.
const COPY = { vi, en }
const LANG = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'vi'
const LANGS = [
  { id: 'vi', label: 'Tiếng Việt', href: PRIVACY },
  { id: 'en', label: 'English', href: `${PRIVACY}?lang=en` },
]
const num = (i) => String(i + 1).padStart(2, '0')

/** Text with the contact address as a mail link. */
function Text({ children }) {
  const parts = children.split(CONTACT_EMAIL)
  return parts.flatMap((part, i) => (i === 0 ? [part] : [<a key={i} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, part]))
}

function Block({ block }) {
  if (block.p) return <p><Text>{block.p}</Text></p>
  if (block.ul) return <ul>{block.ul.map((item) => <li key={item}><Text>{item}</Text></li>)}</ul>
  const { head, rows } = block.table
  return (
    <div className="pv-table">
      <table>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {/* data-label repeats the column heading above each cell when a phone stacks the table. */}
              {row.map((cell, i) => (i === 0
                ? <th key={i} scope="row" data-label={head[i]}>{cell}</th>
                : <td key={i} data-label={head[i]}><Text>{cell}</Text></td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Privacy() {
  const c = COPY[LANG]
  useEffect(() => {
    document.documentElement.lang = c.lang
    document.title = c.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.description)
  }, [c])

  return (
    <div id="top">
      <SiteHeader home="/" />
      <main className="wrap">
        <header className="pv-head">
          <nav className="pv-langs" aria-label="Ngôn ngữ / Language">
            {LANGS.map((l) => (
              <a key={l.id} href={l.href} lang={l.id} hrefLang={l.id} className="pill pv-lang" aria-current={l.id === LANG ? 'true' : undefined}>{l.label}</a>
            ))}
          </nav>
          <p className="small pv-eyebrow">{c.eyebrow}</p>
          <h1 className="display">{c.heading}</h1>
          <p className="pv-lead">{c.lead}</p>
          <p className="small">{c.updated}</p>
        </header>

        <div className="pv-body">
          <nav className="pv-toc" aria-label={c.toc}>
            <p className="small pv-toc-h">{c.toc}</p>
            <ol>
              {c.sections.map((s, i) => (
                <li key={s.id}><a href={`#${s.id}`}><span className="pv-num">{num(i)}</span>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="pv-sections">
            {c.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="pv-sec" aria-labelledby={`${s.id}-h`}>
                <h2 className="title" id={`${s.id}-h`}><span className="pv-num">{num(i)}</span>{s.title}</h2>
                {s.blocks.map((b, j) => <Block key={j} block={b} />)}
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter home="/" />
    </div>
  )
}
