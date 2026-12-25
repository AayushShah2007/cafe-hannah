import { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin, Menu as MenuIcon, X } from 'lucide-react'
import { cafeData } from '../data/cafeData.js'
import useActiveSection from '../hooks/useActiveSection.js'
import './Navbar.css'

// Sections watched for the active-link highlight. "Bestsellers" sits under Menu.
const SECTION_IDS = ['home', 'story', 'bestsellers', 'menu', 'gallery', 'contact']
const NAV_ALIAS = { bestsellers: 'menu' }

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)
  const activeId = NAV_ALIAS[activeSection] ?? activeSection

  // Sticky shadow + compact height after a little scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile panel: lock page scroll, close on Escape, close when resizing to desktop.
  // The lock goes on <html>, not <body>: a body overflow lock breaks the sticky
  // header and would push the header (and menu) off screen when scrolled down.
  useEffect(() => {
    if (!open) return undefined

    const root = document.documentElement
    root.classList.add('no-scroll')

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 960) setOpen(false)
    }
    // Stop touches outside the panel (e.g. on the header) from scrolling the page
    const onTouchMove = (event) => {
      if (!event.target.closest?.('.mobile-panel')) event.preventDefault()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    document.addEventListener('touchmove', onTouchMove, { passive: false })

    return () => {
      root.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('touchmove', onTouchMove)
    }
  }, [open])

  const closePanel = () => setOpen(false)

  // Mobile panel links: close the panel first, then glide to the section.
  // (The page scroll is locked while the panel is open.)
  const goToFromPanel = (event, href) => {
    event.preventDefault()
    setOpen(false)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', href)
    }, 90)
  }

  return (
    <>
      <header className={`navbar${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="brand"
          aria-label="Cafe Hannah — back to top"
          onClick={(event) => {
            if (open) goToFromPanel(event, '#home')
          }}
        >
          <span className="brand__mark" aria-hidden="true">
            H
          </span>
          <span className="brand__text">
            <span className="brand__cafe">Cafe</span> <span className="brand__hannah">Hannah</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary">
          <ul>
            {cafeData.navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`navbar__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <a href="#menu" className="btn btn--primary navbar__cta">
          Explore Menu
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <MenuIcon size={22} aria-hidden="true" />}
        </button>
      </div>
      </header>

      {/* Mobile navigation panel: a fixed layer under the header, outside it,
          so the sticky blurred bar can never clip or hide it. */}
      <div
        id="mobile-menu"
        className={`mobile-panel${open ? ' is-open' : ''}`}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="mobile-panel__inner">
          <nav aria-label="Mobile primary">
            <ul className="mobile-nav">
              {cafeData.navLinks.map((link, index) => {
                const isActive = activeId === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`mobile-nav__link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(event) => goToFromPanel(event, link.href)}
                    >
                      <span className="mobile-nav__num" aria-hidden="true">
                        0{index + 1}
                      </span>
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mobile-panel__foot">
            <a
              href="#menu"
              className="btn btn--primary btn--block"
              onClick={(event) => goToFromPanel(event, '#menu')}
            >
              Explore Menu
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="mobile-panel__loc">
              <MapPin size={15} aria-hidden="true" />
              {cafeData.locationLabel}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
