import { useEffect } from 'react'
import '../landing.css'
import './legal.css'
import { CONTACT, CONTACT_EMAIL, LEGAL_COMPLAINTS, LEGAL_PRICING_PAYMENT, LEGAL_PRIVACY, LEGAL_TERMS, PRICING } from '../config.js'
import { SiteFooter, SiteHeader } from '../shared.jsx'
import { LANG, LANGS, langQuery } from './lang.js'

// The shared page for rotexai.com/legal/<slug>/ (aos docs/specs/261212-terms-acceptance.md): a heading, a contents list
// and numbered sections. Vietnamese by default, English at ?lang=en; each document's text lives in its copy.*.js, where
// a block is { p }, { ul: [...] } or { table: { head, rows } }.

// Addresses that become links wherever a text names them.
const LINKS = {
  [CONTACT_EMAIL]: `mailto:${CONTACT_EMAIL}`,
  'rotexai.com/contact': CONTACT,
  'rotexai.com/legal/complaints': `${LEGAL_COMPLAINTS}${langQuery}`,
  'rotexai.com/legal/pricing-payment': `${LEGAL_PRICING_PAYMENT}${langQuery}`,
  'rotexai.com/legal/privacy': `${LEGAL_PRIVACY}${langQuery}`,
  'rotexai.com/legal/terms': `${LEGAL_TERMS}${langQuery}`,
  'rotexai.com/pricing': PRICING,
}
const LINK_SPLIT = new RegExp(`(${Object.keys(LINKS).map((l) => l.replace(/[.]/g, '\\.')).join('|')})`)
const num = (i) => String(i + 1).padStart(2, '0')

function Text({ children }) {
  return children.split(LINK_SPLIT).map((part, i) => (LINKS[part] ? <a key={i} href={LINKS[part]}>{part}</a> : part))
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

/** The site's header and footer around a legal page's heading; `children` is what follows it. */
export function LegalShell({ copy, children }) {
  const c = copy[LANG]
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
              <a key={l.id} href={`${window.location.pathname}${l.query}`} lang={l.id} hrefLang={l.id} className="pill pv-lang" aria-current={l.id === LANG ? 'true' : undefined}>{l.label}</a>
            ))}
          </nav>
          <p className="small pv-eyebrow">{c.eyebrow}</p>
          <h1 className="display">{c.heading}</h1>
          <p className="pv-lead">{c.lead}</p>
          {c.updated && <p className="small">{c.updated}</p>}
        </header>
        {children(c)}
      </main>
      <SiteFooter home="/" />
    </div>
  )
}

export default function LegalPage({ copy }) {
  return (
    <LegalShell copy={copy}>
      {(c) => (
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
      )}
    </LegalShell>
  )
}
