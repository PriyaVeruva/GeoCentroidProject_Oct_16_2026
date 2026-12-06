import { useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'
import Button from '../components/ui/Button.jsx'
import CtaBanner from '../components/ui/CtaBanner.jsx'
import '../styles/pages.css'

function FactIcon({ name }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'project') {
    return (
      <svg {...common}>
        <path d="M4 7.5 12 4l8 3.5V20H4V7.5Z" />
        <path d="M9 20v-6h6v6" />
      </svg>
    )
  }
  if (name === 'services') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
      </svg>
    )
  }
  if (name === 'type') {
    return (
      <svg {...common}>
        <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function RailButton({ direction, label, onClick }) {
  return (
    <button type="button" className="card-rail-btn" aria-label={label} onClick={onClick}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {direction === 'prev' ? <path d="M15 6 9 12l6 6" /> : <path d="m9 6 6 6-6 6" />}
      </svg>
    </button>
  )
}

function CardRail({ eyebrow, title, label, trackClass, visible = 3, children }) {
  const scroller = useRef(null)
  const drag = useRef({ active: false, startX: 0, scroll: 0, moved: false })
  const [dragging, setDragging] = useState(false)

  function move(dir) {
    const el = scroller.current
    if (!el) return
    const cards = [...el.children]
    const page = Math.max(1, Number(visible) || 1)
    const current = cards.findIndex((card) => card.offsetLeft >= el.scrollLeft - 4)
    const start = Math.max(0, current < 0 ? 0 : current)
    const pageStart = Math.floor(start / page) * page
    const next = Math.min(Math.max(0, cards.length - page), pageStart + dir * page)
    el.scrollTo({ left: cards[next]?.offsetLeft || 0, behavior: 'smooth' })
  }

  function onPointerDown(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const el = scroller.current
    drag.current = { active: true, startX: event.clientX, scroll: el.scrollLeft, moved: false }
    setDragging(true)
    el.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event) {
    if (!drag.current.active) return
    const dx = event.clientX - drag.current.startX
    if (Math.abs(dx) > 4) drag.current.moved = true
    scroller.current.scrollLeft = drag.current.scroll - dx
  }

  function onPointerUp() {
    drag.current.active = false
    setDragging(false)
  }

  return (
    <div className={`card-rail rail-visible-${visible}`}>
      <div className="case-section-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="card-rail-nav">
          <RailButton direction="prev" label={`Show previous ${label}`} onClick={() => move(-1)} />
          <RailButton direction="next" label={`Show next ${label}`} onClick={() => move(1)} />
        </div>
      </div>
      <div
        className={`card-rail-track ${trackClass || ''}${dragging ? ' is-dragging' : ''}`}
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {children}
      </div>
    </div>
  )
}

function CaseStudy({ project }) {
  const study = project.caseStudy
  return (
    <>
      <article className="case-study">
        {study.fullBanner ? (
          <header className="case-banner">
            <div className="case-banner-crumb">
              <div className="container">
                <p className="breadcrumb">
                  <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span>{project.title}</span>
                </p>
              </div>
            </div>
            <h1 className="visually-hidden">{study.headline}</h1>
            <img src={study.banner || project.image} alt={study.headline} />
          </header>
        ) : study.overlay ? (
          <header className="case-banner is-overlay">
            <img src={project.image} alt="" />
            <div className="case-banner-copy">
              <p className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span>{project.title}</span>
              </p>
              <p className="case-banner-kicker">{study.kicker}</p>
              <h1>{study.headline}</h1>
              <p className="lede">{study.lede}</p>
            </div>
          </header>
        ) : (
          <header className="case-hero">
            <div className="case-hero-copy">
              <p className="breadcrumb">
                <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span>{project.title}</span>
              </p>
              <p className="eyebrow">{study.kicker}</p>
              <h1>{study.headline}</h1>
              <p className="lede">{study.lede}</p>
            </div>
            <div className={`case-hero-media${study.heroPhoto ? ' is-photo' : ''}`}>
              <img src={project.image} alt={study.headline} />
            </div>
          </header>
        )}

        <section className="case-block">
          <div className="container">
            <div className="case-meta-grid">
              {study.facts.map((fact) => (
                <div className="case-meta-item" key={fact.label}>
                  <span className="case-meta-icon"><FactIcon name={fact.icon} /></span>
                  <div>
                    <strong>{fact.label}</strong>
                    <p>{fact.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="eyebrow">Overview</p>
            <h2>Project Overview</h2>
            <div className="case-overview">
              <div className="case-story">
                {study.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <aside className="case-aside">
                <p className="eyebrow">Why it matters</p>
                <p>{study.overviewAside}</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="case-block case-block-soft">
          <div className="container">
            <CardRail eyebrow="Challenge" title="Project Challenges" label="challenges" trackClass="case-challenges" visible={2}>
              {study.challenges.map((item) => (
                <article key={item.n}>
                  <span>{item.n}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </CardRail>
          </div>
        </section>

        <section className="case-block">
          <div className="container">
            <p className="eyebrow">BIM Scope</p>
            <h2>Project BIM Scope</h2>
            <div className="case-scope">
              {study.scope.map((item) => (
                <article key={item.title}>
                  <img src={item.image} alt="" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="case-block case-block-soft case-block-last">
          <div className="container">
            <p className="eyebrow">Project Approach</p>
            <h2>Scan-to-BIM Workflow</h2>
            <ol className="case-workflow">
              {study.workflow.map((step) => (
                <li key={step.n}>
                  <span>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </article>
      <CtaBanner
        title="Let’s Build Something Together"
        text="Share your project requirements and our team will get back to you with the right solution."
        action="Request a Quote"
      />
    </>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <Navigate to="/projects" replace />
  if (project.caseStudy) return <CaseStudy project={project} />

  const others = projects.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="breadcrumb">
              <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span>{project.title}</span>
            </p>
            <p className="eyebrow">{project.tag}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <p className="section-lead">{project.location} · {project.year}</p>
            <Button to="/quote">Discuss a similar project</Button>
          </div>
          <div className="hero-visual">
            <img src={project.image} alt={project.title} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-body">
          <h2 className="section-title">Challenge</h2>
          <p>{project.challenge}</p>
          <h2 className="section-title">Approach</h2>
          <p>{project.approach}</p>
          <h2 className="section-title">Outcome</h2>
          <p>{project.outcome}</p>
          <h2 className="section-title">Services used</h2>
          <p>
            {project.services.map((item, i) => (
              <span key={item.to}>
                {i > 0 ? ' · ' : ''}
                <Link className="link-arrow" to={item.to}>{item.label}</Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 24 }}>More projects</h2>
          <div className="overview-grid">
            {others.map((item) => (
              <Link className="overview-card" to={`/projects/${item.slug}`} key={item.slug}>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
                <span className="link-arrow">View project →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let’s Build Something Together"
        text="Share your project requirements and our team will get back to you with the right solution."
        action="Request a Quote"
      />
    </>
  )
}
