import { useEffect, useRef, useState } from 'react'
import './landing.css'
import { PORTAL, MARKET, marketHref } from './config.js'
import { GROUPS, TYPES } from './erp.jsx'
import { Icon, Mark, Popover, SiteFooter, SiteHeader, TypeMenu } from './shared.jsx'

// Landing page. Specs: aos docs/specs/261107-landing-redesign.md, restyled by 261117-landing-airtable-style.md.

// The four stages of the hero video, one image each, drawn from the film's own screens (aos
// studio/video/videos/landing-hero/v5/demo/cards.mjs renders public/how/).
const STEPS = [
  {
    id: 'buoc-1',
    tone: 'blue',
    title: 'Kể bằng lời thường',
    line: 'Nói như kể cho nhân viên mới, không cần biết lập trình.',
    alt: 'Chủ quán gõ một câu kể cách quán bán hàng vào ô trò chuyện với Rox',
  },
  {
    id: 'buoc-2',
    tone: 'cyan',
    title: 'Duyệt kế hoạch dễ hiểu',
    line: 'Mỗi điều bạn kể thành một phần rõ ràng: bảng, quy trình, màn hình.',
    alt: 'Kế hoạch của Rox gồm dữ liệu, màn hình, quy trình và tự động hóa, mỗi phần kèm lời kể đã sinh ra nó',
  },
  {
    id: 'buoc-3',
    tone: 'orange',
    title: 'Xem phần mềm được dựng',
    line: 'Từng phần được dựng và kiểm tra trước khi bạn dùng.',
    alt: 'Rox đang xây từng phần, bên cạnh là ứng dụng gọi món dần hiện ra',
  },
  {
    id: 'buoc-4',
    tone: 'sand',
    title: 'Dùng ngay, thấy từng bước',
    line: 'Mỗi đơn đi qua từng bước bạn đọc hiểu được; sai ở đâu thấy ngay.',
    alt: 'Đơn bàn 4 vừa lưu xong, bên cạnh là quy trình Ghi đơn với từng bước đã hoàn tất',
  },
]

// "Thêm +" at the end of the filter row (spec A6): every ERP type as a link into the marketplace page.
function MoreMenu() {
  return (
    <Popover id="more-menu" buttonClass="pill" panelClass="types-menu" align="right" label={<>Thêm <span aria-hidden="true">+</span></>}>
      <TypeMenu />
    </Popover>
  )
}

function Templates() {
  const [filter, setFilter] = useState('featured')
  const shown = TYPES.filter((t) => (filter === 'featured' ? t.featured : t.group === filter))
  return (
    <section id="nganh-nghe" className="section wrap">
      <div className="tpl-head">
        <h2 className="h2">Bắt đầu từ ngành của bạn</h2>
        <div className="filter-row">
          <div className="pills" role="group" aria-label="Lọc theo nhóm ngành">
            {GROUPS.map((f) => (
              <button key={f.id} type="button" className="pill" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
            ))}
          </div>
          <MoreMenu />
        </div>
      </div>
      <ul className="tpl-grid">
        {shown.map((t) => (
          <li key={t.id}>
            <a href={marketHref({ area: t.id })} className={`tpl tone-${t.tone}`}>
              <span className="tpl-name">{t.name}</span>
              <span className="tpl-art"><Icon size={128}>{t.icon}</Icon></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="tpl-more">
        <a href={MARKET} className="btn btn-line">Xem tất cả</a>
      </div>
    </section>
  )
}

// What shops manage with today: the closing card's answer to its own question (spec A7).
const TOOLS = [
  { label: 'Sổ tay', icon: <><path d="M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6z" /><path d="M9 3v18M12 8h4M12 12h4" /></> },
  { label: 'Excel', icon: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16" /></> },
  { label: 'Tin nhắn', icon: <path d="M4 5h16v11H9l-5 4z" /> },
]

function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches)
  useEffect(() => {
    const mq = window.matchMedia?.(query)
    if (!mq) return
    const sync = () => setMatch(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [query])
  return match
}

// Which step card is in the middle band of the viewport (drives the numbered list, spec A5).
function useActiveCard(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return active
}

// The hero files, versioned per render: GitHub Pages caches for 10 minutes and that cannot be changed, so a new render
// gets a new folder and a visitor never mixes old and new files (aos docs/specs/261201-landing-hero-quality-seo.md D7).
const HERO_DIR = '/hero/v5'

// True once the page's `load` event has fired: the video waits for it so it never competes with the poster (the LCP),
// the fonts or the JS (spec 261201 D5).
function usePageLoaded() {
  const [loaded, setLoaded] = useState(() => typeof document !== 'undefined' && document.readyState === 'complete')
  useEffect(() => {
    if (loaded) return
    const on = () => setLoaded(true)
    window.addEventListener('load', on, { once: true })
    return () => window.removeEventListener('load', on)
  }, [loaded])
  return loaded
}

// Data saver on, or a 2G connection: the video waits for a tap on play (spec 261201 D6).
const liteNetwork = () => {
  const c = typeof navigator !== 'undefined' ? navigator.connection : undefined
  return !!c && (!!c.saveData || /(^|-)2g$/.test(c.effectiveType ?? ''))
}

// Muted loop: the demo on the portal's new screens (aos studio/video/videos/landing-hero/v5), rendered by its
// render.mjs: the 16:9 cut at 2400x1350, or the 4:5 cut below 1024 px. It loads after the page and only while
// in view, pauses out of view, and has a pause button under the frame (WCAG 2.2.2); reduced motion gets the poster only.
// Specs: aos docs/specs/261126-landing-hero-v3.md D11 and 261201-landing-hero-quality-seo.md.
function HeroVideo() {
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const tall = useMedia('(max-width: 1023px)')
  const name = tall ? 'hero-tall' : 'hero'
  const [w, h] = tall ? [1080, 1350] : [2400, 1350]
  const alt = 'RotexAI lên kế hoạch và dựng phần mềm gọi món cho quán cà phê từ một câu kể'
  const frame = useRef(null)
  const video = useRef(null)
  const loaded = usePageLoaded()
  const [lite] = useState(liteNetwork)
  const [tapped, setTapped] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(false)
  // The video may download once the page has loaded (and the network is not data-saving), or once play is tapped.
  const allowed = (loaded && !lite) || tapped

  useEffect(() => {
    const el = frame.current
    if (!el || typeof IntersectionObserver === 'undefined') return setInView(true)
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= 0.25), { threshold: [0, 0.25] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // `name` and `still` swap the <video> element, so the new one is brought to the same state.
  // iOS Safari autoplays only a muted video, and React sets `muted` as a property but never writes the
  // attribute, so it is set both ways. Low Power Mode still blocks autoplay; `playing` then stays false and
  // the button shows play, which works because a tap is a user gesture.
  // No `autoPlay` attribute: it would start the download during page load whatever `preload` says.
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    if (allowed && inView && !userPaused) {
      v.preload = 'auto'
      v.play()?.catch(() => {})
    } else v.pause()
  }, [allowed, inView, userPaused, name, still])

  const [playing, setPlaying] = useState(false)
  const toggle = () => {
    const v = video.current
    if (playing) {
      setUserPaused(true)
      v?.pause()
    } else {
      setTapped(true)
      setUserPaused(false)
      v?.play()?.catch(() => {})
    }
  }

  return (
    <figure id="cach-lam" className={tall ? 'video tall' : 'video'}>
      <div ref={frame} className={tall ? 'video-frame tall' : 'video-frame'}>
        {still ? (
          <img src={`${HERO_DIR}/${name}-poster.jpg`} width={w} height={h} alt={alt} />
        ) : (
          <video ref={video} key={name} muted loop playsInline preload="none" poster={`${HERO_DIR}/${name}-poster.jpg`} width={w} height={h} aria-label={alt}
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
            <source src={`${HERO_DIR}/${name}.mp4`} type="video/mp4" />
          </video>
        )}
      </div>
      {/* Under the frame, so it never covers the portal's own buttons in the video (spec 261201 R11). */}
      {!still && (
        <button type="button" className="video-toggle" aria-label={playing ? 'Tạm dừng video' : 'Phát video'} onClick={toggle}>
          <Icon size={22}>
            {!playing ? (
              <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
            ) : (
              <path d="M8 5v14M16 5v14" strokeWidth="3" />
            )}
          </Icon>
        </button>
      )}
      <figcaption>Mô phỏng giao diện: chủ Quán Mộc kể cách quán bán hàng, còn RotexAI lên kế hoạch, xây dựng và vận hành ứng dụng gọi món và doanh thu của quán.</figcaption>
    </figure>
  )
}

const STEP_IDS = STEPS.map((b) => b.id)

function HowItWorks() {
  const active = useActiveCard(STEP_IDS)
  return (
    <section id="loi-ich" className="section wrap">
      <h2 className="h2">Phần mềm chạy đúng cách quán bạn làm.</h2>
      <div className="steps">
        <nav className="step-list" aria-label="Cách làm">
          <ol>
            {STEPS.map((b, i) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="step-link" aria-current={active === b.id ? 'true' : undefined}>
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span> {b.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ul className="cards">
          {STEPS.map((b, i) => (
            <li key={b.id} id={b.id} className={`card tone-${b.tone}`}>
              <div className="card-text">
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="title">{b.title}</h3>
                <p className="card-line">{b.line}</p>
              </div>
              <img className="card-shot" src={`/how/how-${i + 1}.webp`} width={1600} height={900} loading="lazy" decoding="async" alt={b.alt} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="top">
      <SiteHeader />

      <main>
        <section className="hero wrap">
          <h1 className="display">Kể cách quán bạn bán hàng.<br />Có ngay phần mềm quản lý.</h1>
          <p className="lead">Không cần lập trình. Bạn kể bằng lời thường ngày, RotexAI làm phần mềm đúng như vậy.</p>
          <div className="actions">
            <a href={PORTAL} className="btn btn-dark">Thử ngay</a>
            <a href="#loi-ich" className="btn btn-line">Xem cách làm</a>
          </div>
          <HeroVideo />
        </section>

        <HowItWorks />

        <Templates />

        <section className="section wrap">
          <div className="cta">
            <div className="cta-text">
              <h2 className="h2">Quán của bạn đang quản lý bằng gì?</h2>
              <a href={PORTAL} className="btn btn-white">Kể cho RotexAI nghe</a>
            </div>
            <div className="cta-art">
              <ul className="cta-tools">
                {TOOLS.map((t) => (
                  <li key={t.label} className="cta-tool"><Icon size={22}>{t.icon}</Icon>{t.label}</li>
                ))}
              </ul>
              <svg className="cta-join" viewBox="0 0 88 188" fill="none" aria-hidden="true">
                <path d="M0 26C44 26 44 94 88 94M0 94h88M0 162C44 162 44 94 88 94" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" />
              </svg>
              <span className="cta-mark"><Mark /></span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
