import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { megaMenu, navLinks } from '../../data/navigation.js'
import { projects } from '../../data/projects.js'
import { searchServices } from '../../data/searchServices.js'
import { Icon, Logo } from '../ui/Icons.jsx'
import Button from '../ui/Button.jsx'
import '../../styles/header.css'

const darkHeroRoutes = ['/', '/about', '/industries', '/projects', '/insights', '/contact', '/quote']

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const caseStudy = projects.some((item) => item.caseStudy && pathname === `/projects/${item.slug}`)
  const isDark = darkHeroRoutes.includes(pathname) || /^\/services\/[^/]+$/.test(pathname) || caseStudy
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [megaOpen, setMegaOpen] = useState(false)

  function closeMega() {
    setMegaOpen(false)
  }

  useEffect(() => {
    setOpen(false)
    setSearchOpen(false)
    setMegaOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!megaOpen) return undefined

    function onKey(e) {
      if (e.key === 'Escape') closeMega()
    }

    function onPointerDown(e) {
      const target = e.target
      if (!(target instanceof Element)) return
      if (target.closest('.mega') || target.closest('[aria-haspopup="true"]')) return
      closeMega()
    }

    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [megaOpen])

  useEffect(() => {
    document.body.style.overflow = open || megaOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, megaOpen])

  function onSearch(e) {
    e.preventDefault()
    const q = query.trim()
    if (!q) return

    const matches = searchServices(q)
    setSearchOpen(false)
    setQuery('')
    setOpen(false)

    if (!matches.length) {
      toast.info(`No services found for “${q}”.`, { toastId: `search-empty-${q.toLowerCase()}` })
      return
    }

    const target = matches[0]
    toast.success(
      matches.length === 1
        ? `Opening ${target.name}.`
        : `Found ${matches.length} services for “${q}”. Opening ${target.name}.`,
      { toastId: `search-ok-${target.slug}` }
    )
    navigate(`/services/${target.slug}`)
  }

  return (
    <>
      {megaOpen ? (
        <button type="button" className="mega-backdrop" aria-label="Close services menu" onClick={closeMega} />
      ) : null}
      <header className={`header ${isDark ? 'header-dark' : 'header-light'}`}>
      <div className="header-inner">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo light={isDark} />
        </Link>

        <nav className="nav" aria-label="Primary">
          {navLinks.map((link) =>
            link.mega ? (
              <div className={`nav-item ${megaOpen ? 'open' : ''}`} key={link.label}>
                <button
                  className={pathname.startsWith('/services') ? 'active' : ''}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  onClick={() => setMegaOpen((v) => !v)}
                >
                  {link.label} ▾
                </button>
                <div className="mega">
                  {megaMenu.map((col) => (
                    <div className={`mega-col${pathname === col.to ? ' is-current' : ''}`} key={col.title}>
                      <h4>
                        {col.to ? (
                          <Link to={col.to} onClick={closeMega}>
                            <Icon name={col.icon} size={16} />
                            <span>{col.title}</span>
                          </Link>
                        ) : (
                          <>
                            <Icon name={col.icon} size={16} />
                            <span>{col.title}</span>
                          </>
                        )}
                      </h4>
                      {col.items.map((item) => (
                        <Link
                          className={`mega-item${pathname === item.to ? ' is-active' : ''}`}
                          key={item.label}
                          to={item.to}
                          onClick={closeMega}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" onClick={() => { setSearchOpen((v) => !v); setOpen(false) }}>
            <Icon name="search" size={18} />
          </button>
          <Button className="header-quote" to="/quote">Request a Quote</Button>
          <button
            className="icon-btn menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => { setOpen((v) => !v); setSearchOpen(false) }}
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>

      {searchOpen ? (
        <form className="search-panel" onSubmit={onSearch}>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services..."
          />
          <Button type="submit" withArrow={false}>Go</Button>
        </form>
      ) : null}

      {open ? (
        <div className="mobile-drawer">
          {navLinks.map((link) =>
            link.mega ? (
              <details className="mobile-acc" key={link.label}>
                <summary>{link.label}</summary>
                <Link to={link.to} onClick={() => setOpen(false)}>All services</Link>
                {megaMenu.map((col) => (
                  <Link key={col.title} to={col.to || link.to} onClick={() => setOpen(false)}>
                    {col.title}
                  </Link>
                ))}
              </details>
            ) : (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            )
          )}
          <Button to="/quote" onClick={() => setOpen(false)}>Request a Quote</Button>
        </div>
      ) : null}
    </header>
    </>
  )
}
