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
            <img src={study.banner || project.image} alt="" />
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
            <div className="case-section-head">
              <div>
                <p className="eyebrow">Challenge</p>
                <h2>Project Challenges</h2>
              </div>
            </div>
            <div className="case-challenges">
              {study.challenges.map((item) => (
                <article key={item.n}>
                  <span>{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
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

        <section className={`case-block case-block-soft${study.deliverables || study.results ? '' : ' case-block-last'}`}>
          <div className="container">
            <p className="eyebrow">Workflow</p>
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

        {(study.deliverables || study.benefits || study.results) && (
          <section className="case-block case-block-last case-outcomes-block">
            <div className={`container case-outcomes${study.benefits ? ' is-triple' : ''}`}>
              {study.deliverables && (
                <article className="case-outcome-panel">
                  <p className="eyebrow">Deliverables</p>
                  <h2>What we delivered</h2>
                  <ul className={`case-deliverable-grid${study.deliverables.length <= 3 ? ' is-stack' : ''}`}>
                    {study.deliverables.map((item, i) => (
                      <li key={item}>
                        <span className="case-tick" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
              {study.benefits && (
                <article className="case-outcome-panel is-soft">
                  <p className="eyebrow">Benefits</p>
                  <h2>Why it matters</h2>
                  <ul className="case-result-list is-light">
                    {study.benefits.map((item) => (
                      <li key={item}>
                        <span className="case-tick-icon" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2.5 7.2 5.4 10.1 11.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
              {study.results && (
                <article className="case-outcome-panel is-emphasis">
                  <p className="eyebrow">Results</p>
                  <h2>Project Outcomes</h2>
                  {study.resultsIntro && <p className="case-outcomes-intro">{study.resultsIntro}</p>}
                  <ul className="case-result-list">
                    {study.results.map((item) => (
                      <li key={item}>
                        <span className="case-tick-icon" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2.5 7.2 5.4 10.1 11.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </section>
        )}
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
