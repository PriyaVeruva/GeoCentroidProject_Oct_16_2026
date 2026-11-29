import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Button from '../components/ui/Button.jsx'
import { Icon } from '../components/ui/Icons.jsx'
import { insightAwards, insightCulture, insightEvents, insightUpcoming, insights } from '../data/insights.js'
import '../styles/pages.css'

const featuredArticles = insights.filter((post) => post.featured)

function AwardLaurel() {
  return (
    <svg className="award-laurel" viewBox="0 0 88 88" aria-hidden="true">
      <path d="M44 14c-8 10-16 18-22 32-2 5 1 12 8 12 6 0 10-5 12-11" />
      <path d="M44 14c8 10 16 18 22 32 2 5-1 12-8 12-6 0-10-5-12-11" />
      <path d="M24 56c-4 6-6 12-4 18M64 56c4 6 6 12 4 18" />
      <path d="M30 28c-3 1-6 4-8 8M58 28c3 1 6 4 8 8M32 40c-4 2-7 6-8 10M56 40c4 2 7 6 8 10" />
      <path d="M38 78h12" />
    </svg>
  )
}

function MediaThumb({ image, alt, videoId, videoSrc, onPlay }) {
  const media = videoSrc ? { src: videoSrc } : videoId ? { youtubeId: videoId } : null
  return (
    <div className="insights-thumb">
      {videoSrc ? (
        <video src={`${videoSrc}#t=1`} muted playsInline preload="metadata" />
      ) : (
        <img src={image} alt={alt} />
      )}
      {media ? (
        <button type="button" className="insights-play" onClick={() => onPlay(media)} aria-label="Play video">
          <Icon name="play" size={28} />
        </button>
      ) : null}
    </div>
  )
}

function eventMedia(event) {
  if (event.videoSrc) return { src: event.videoSrc, title: event.videoTitle || event.title }
  if (event.videoId) return { youtubeId: event.videoId, title: event.videoTitle || event.title }
  return null
}

export default function Insights() {
  const [video, setVideo] = useState(null)
  const [story, setStory] = useState(null)
  const [showAllEvents, setShowAllEvents] = useState(false)
  const [showAllAwards, setShowAllAwards] = useState(false)
  const [email, setEmail] = useState('')
  const visibleEvents = showAllEvents ? insightEvents : insightEvents.filter((event) => event.featured)
  const visibleAwards = showAllAwards ? insightAwards : insightAwards.filter((award) => award.featured)
  const videoAwards = visibleAwards.filter((award) => award.videoSrc)
  const badgeAwards = visibleAwards.filter((award) => !award.videoSrc)
  const featuredLife = insightCulture.filter((item) => item.featured)
  const lifeTiles = insightCulture.filter((item) => !item.featured)

  useEffect(() => {
    if (!video && !story) return undefined
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (video) setVideo(null)
      else setStory(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [video, story])

  function subscribe(e) {
    e.preventDefault()
    toast.success('You are on the list. We will share new articles and events.')
    setEmail('')
  }

  return (
    <>
      <section className="dark-hero insights-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link to="/">Home</Link> / <span>Insights</span>
          </p>
          <h1>Insights</h1>
          <p>Stay informed with our latest articles, events, and achievements in geospatial and digital engineering.</p>
        </div>
      </section>

      <section className="section" id="upcoming">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Upcoming Events</p>
              <h2 className="section-title">Meet Us Next</h2>
              <p className="section-lead">
                Join GeoCentroid at upcoming conferences and exhibitions across geospatial, BIM and digital engineering.
              </p>
            </div>
          </div>
          <div className="insights-upcoming-grid">
            {insightUpcoming.map((event) => (
              <article className="insights-upcoming-card" key={event.slug}>
                <div className="insights-upcoming-media">
                  <img src={event.image} alt={event.title} />
                </div>
                <div className="insights-upcoming-body">
                  <div className="insights-upcoming-meta">
                    <span className="insights-date">{event.date}</span>
                    {event.note ? <span className="insights-upcoming-note">{event.note}</span> : null}
                  </div>
                  <h3>{event.title}</h3>
                  <p className="insights-upcoming-place">{event.place}</p>
                  <p>{event.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="events">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Events & Exhibitions</p>
              <h2 className="section-title">Connect. Collaborate. Innovate.</h2>
              <p className="section-lead">
                Meet GeoCentroid at global events and exhibitions to explore our latest innovations and solutions.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowAllEvents((open) => !open)}
            >
              {showAllEvents ? 'Show less' : 'View All Events'}
            </Button>
          </div>
          <div className="insights-event-grid">
            {visibleEvents.map((event) => {
              const media = eventMedia(event)
              return (
              <article className="insights-event-card" key={event.slug}>
                <MediaThumb
                  image={event.image}
                  alt={event.title}
                  videoId={event.videoId}
                  videoSrc={event.videoSrc}
                  onPlay={setVideo}
                />
                <div className="insights-event-body">
                  <span className="insights-date">{event.date}</span>
                  <h3>{event.title}</h3>
                  <p>{event.text}</p>
                  <div className="insights-event-links">
                    {event.body ? (
                      <button type="button" className="link-arrow insights-text-btn" onClick={() => setStory(event)}>
                        Read more →
                      </button>
                    ) : null}
                    {media ? (
                      <button type="button" className="link-arrow insights-text-btn" onClick={() => setVideo(media)}>
                        Watch video →
                      </button>
                    ) : event.href ? (
                      <a className="link-arrow" href={event.href} target="_blank" rel="noreferrer">
                        Learn More →
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" id="awards">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Awards & Excellence</p>
              <h2 className="section-title">Our Awards & Recognition</h2>
              <p className="section-lead">
                Recognising our commitment to innovation, quality and impact.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowAllAwards((open) => !open)}
            >
              {showAllAwards ? 'Show less' : 'View All Awards'}
            </Button>
          </div>
          <div className="insights-award-films">
            {videoAwards.map((award) => {
              const media = eventMedia(award)
              return (
                <article className="insights-award-film" key={award.title}>
                  <MediaThumb
                    videoSrc={award.videoSrc}
                    alt={award.title}
                    onPlay={setVideo}
                  />
                  <div className="insights-award-body">
                    <span className="insights-award-mark" aria-hidden="true">
                      <AwardLaurel />
                    </span>
                    <span className="insights-date">{award.year}</span>
                    <h3>{award.title}</h3>
                    {award.text ? <p className="insights-award-text">{award.text}</p> : null}
                    <div className="insights-event-links">
                      {award.body ? (
                        <button type="button" className="link-arrow insights-text-btn" onClick={() => setStory(award)}>
                          Read more →
                        </button>
                      ) : null}
                      <button type="button" className="link-arrow insights-text-btn" onClick={() => setVideo(media)}>
                        Watch video →
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          {badgeAwards.length ? (
          <div className="insights-award-grid">
            {badgeAwards.map((award) => (
              <article className="insights-award-card" key={award.title}>
                <AwardLaurel />
                <h3>{award.title}</h3>
                <p>{award.year}</p>
              </article>
            ))}
          </div>
          ) : null}
        </div>
      </section>

      <section className="section" id="articles">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Articles</p>
              <h2 className="section-title">Insights & Perspectives</h2>
              <p className="section-lead">
                Explore our thought leadership, industry insights and expert opinions.
              </p>
            </div>
            <Button href="#articles" variant="ghost">View All Articles</Button>
          </div>
          <div className="insights-article-grid">
            {featuredArticles.map((post) => (
              <Link className="insights-article-card" to={`/insights/${post.slug}`} key={post.slug}>
                <img src={post.image} alt="" />
                <div>
                  <span className="insights-date">{post.date}</span>
                  <h3>{post.title}</h3>
                  <span className="link-arrow">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="culture">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Life at GeoCentroid</p>
              <h2 className="section-title">Our People, Our Culture.</h2>
              <p className="section-lead">
                Celebrating moments, milestones and our commitment to community.
              </p>
            </div>
            <Button href="#culture" variant="ghost">View More</Button>
          </div>
          {featuredLife.map((item) => {
            const media = eventMedia(item)
            return (
              <article className="insights-life-feature" key={item.title}>
                <MediaThumb
                  image={item.image}
                  alt={item.alt}
                  videoSrc={item.videoSrc}
                  onPlay={setVideo}
                />
                <div className="insights-life-feature-body">
                  <span className="insights-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="insights-event-links">
                    {item.body ? (
                      <button type="button" className="link-arrow insights-text-btn" onClick={() => setStory(item)}>
                        Read more →
                      </button>
                    ) : null}
                    {media ? (
                      <button type="button" className="link-arrow insights-text-btn" onClick={() => setVideo(media)}>
                        Watch video →
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            )
          })}
          <div className="insights-life-grid">
            {lifeTiles.map((item) => (
              <article className="insights-life-card" key={item.title}>
                <MediaThumb
                  image={item.image}
                  alt={item.alt}
                  videoId={item.videoId}
                  videoSrc={item.videoSrc}
                  onPlay={setVideo}
                />
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="insights-subscribe">
        <div className="container insights-subscribe-row">
          <div>
            <h2>Stay Updated</h2>
            <p>Get the latest news, articles and events delivered to your inbox.</p>
          </div>
          <form className="insights-subscribe-form" onSubmit={subscribe}>
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>

      {story ? (
        <div className="insights-video-modal" role="dialog" aria-modal="true" aria-labelledby="insights-story-title">
          <button type="button" className="insights-video-backdrop" onClick={() => setStory(null)} aria-label="Close" />
          <div className="insights-story-panel">
            <button type="button" className="insights-video-close" onClick={() => setStory(null)} aria-label="Close">
              <Icon name="close" size={18} />
            </button>
            <span className="insights-date">{story.date || story.year}</span>
            <h2 id="insights-story-title">{story.title}</h2>
            {story.quote ? <blockquote>{story.quote}</blockquote> : null}
            {story.body.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            {eventMedia(story) ? (
              <button
                type="button"
                className="link-arrow insights-text-btn"
                onClick={() => {
                  setStory(null)
                  setVideo(eventMedia(story))
                }}
              >
                Watch video →
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {video ? (
        <div className="insights-video-modal" role="dialog" aria-modal="true" aria-label={video.title || 'Event video'}>
          <button type="button" className="insights-video-backdrop" onClick={() => setVideo(null)} aria-label="Close video" />
          <div className="insights-video-frame">
            <button type="button" className="insights-video-close" onClick={() => setVideo(null)} aria-label="Close">
              <Icon name="close" size={18} />
            </button>
            {video.src ? (
              <video src={video.src} controls autoPlay playsInline />
            ) : (
              <iframe
                title={video.title || 'GeoCentroid video'}
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  )
}
