import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Coffee, MapPin, Pause, Play, Star } from 'lucide-react'
import { cafeData } from '../data/cafeData.js'
import heroLatte from '../assets/images/hero-latte.webp'
import matchaLatte from '../assets/images/matcha-latte.webp'
import aboutPour from '../assets/images/about-pour.webp'
import './Hero.css'

const SLIDES = [
  {
    src: heroLatte,
    label: 'Latte art',
    alt: 'Three cups of latte with leaf latte art on a wooden café table beside green plants',
  },
  {
    src: matchaLatte,
    label: 'Matcha latte',
    alt: 'Matcha latte with leaf latte art in a cream cup',
  },
  {
    src: aboutPour,
    label: 'The pour',
    alt: 'Steamed milk being poured into a cup of espresso',
  },
]

const SLIDE_MS = 5200

export default function Hero() {
  const { rating } = cafeData
  const heroRef = useRef(null)
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  // Follow the "reduce motion" setting live
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Auto-advance the photo slideshow. Stops on hover, focus, pause button
  // or when the tab is hidden. Never runs for reduced motion.
  useEffect(() => {
    if (reduceMotion || hovered || userPaused) return undefined
    const timer = window.setInterval(() => {
      if (document.hidden) return
      setActive((current) => (current + 1) % SLIDES.length)
    }, SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion, hovered, userPaused])

  // Lightweight scroll parallax: moves the photo, stamp and label at
  // different speeds for a layered, editorial feel. Off for reduced motion.
  useEffect(() => {
    const hero = heroRef.current
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hero || prefersReduced) return undefined

    let frame = 0

    const update = () => {
      frame = 0
      const progress = Math.min(window.scrollY, window.innerHeight * 1.1)
      hero.style.setProperty('--hero-parallax', `${(-progress * 0.06).toFixed(1)}px`)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="home"
      className={`hero${reduceMotion ? ' hero--still' : ''}`}
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <span className="hero__glow hero__glow--one" aria-hidden="true" />
      <span className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="container hero__grid">
        {/* ---------- Copy ---------- */}
        <div className="hero__copy">
          <p className="eyebrow" data-reveal>
            Your neighbourhood coffee escape
          </p>

          <h1 id="hero-title" className="hero__title" data-reveal style={{ '--delay': '90ms' }}>
            Good Coffee. <em>Slow Moments.</em> Better Days.
          </h1>

          <p className="hero__lead" data-reveal style={{ '--delay': '180ms' }}>
            Step into Cafe Hannah, a cosy corner in I.C. Colony where thoughtfully enjoyed coffee and
            peaceful moments come together.
          </p>

          <div className="hero__actions" data-reveal style={{ '--delay': '260ms' }}>
            <a href="#menu" className="btn btn--primary">
              Explore Our Menu
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--ghost">
              <MapPin size={17} aria-hidden="true" />
              Find Us
            </a>
          </div>

          <div className="hero__meta" data-reveal style={{ '--delay': '340ms' }}>
            <p className="hero__location">
              <MapPin size={15} aria-hidden="true" />
              {cafeData.locationLabel}
            </p>
            <p
              className="hero__rating"
              aria-label={`Rated ${rating.value} out of 5 from ${rating.count} Google ratings`}
            >
              <Star size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              <strong>{rating.value}</strong>
              <span>· {rating.count} Google ratings</span>
            </p>
          </div>
        </div>

        {/* ---------- Editorial visual (photo slideshow) ---------- */}
        <div
          className="hero__visual"
          data-reveal
          style={{ '--delay': '160ms' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={() => setHovered(false)}
        >
          <figure className="hero__frame" aria-label="Cafe Hannah photo slideshow">
            {SLIDES.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={index === active ? slide.alt : ''}
                aria-hidden={index === active ? undefined : 'true'}
                className={`hero__slide${index === active ? ' is-active' : ''}`}
                width="1000"
                height="1250"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            ))}
            <figcaption className="sr-only" aria-live="polite">
              Photo {active + 1} of {SLIDES.length}: {SLIDES[active].label}
            </figcaption>
          </figure>

          <div className="hero__controls">
            <div className="hero__dots" role="group" aria-label="Choose a hero photo">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  className="hero__dot"
                  aria-label={`Show photo ${index + 1} of ${SLIDES.length}: ${slide.label}`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
            {!reduceMotion && (
              <button
                type="button"
                className="hero__toggle"
                onClick={() => setUserPaused((value) => !value)}
                aria-label={userPaused ? 'Play photo slideshow' : 'Pause photo slideshow'}
              >
                {userPaused ? (
                  <Play size={13} aria-hidden="true" />
                ) : (
                  <Pause size={13} aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          <div className="hero__stamp" aria-hidden="true">
            <svg className="hero__stamp-ring" viewBox="0 0 100 100" focusable="false">
              <defs>
                <path
                  id="hero-stamp-path"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text>
                <textPath href="#hero-stamp-path" startOffset="0">
                  CAFE HANNAH · COFFEE · MATCHA ·
                </textPath>
              </text>
            </svg>
            <Coffee size={22} strokeWidth={1.5} />
          </div>

          <p className="hero__note">
            <span className="hero__note-icon" aria-hidden="true">
              <Coffee size={15} strokeWidth={1.8} />
            </span>
            A little pause in your day.
          </p>
        </div>
      </div>
    </section>
  )
}
