import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info, Maximize2, X } from 'lucide-react'
import { galleryItems } from '../data/galleryData.js'
import './Gallery.css'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null
  const activeItem = isOpen ? galleryItems[activeIndex] : null

  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const touchStartX = useRef(null)

  const close = useCallback(() => setActiveIndex(null), [])

  const step = useCallback((direction) => {
    setActiveIndex((current) => {
      if (current === null) return current
      return (current + direction + galleryItems.length) % galleryItems.length
    })
  }, [])

  const openAt = (index, trigger) => {
    // Remember the tile so focus returns to it when the viewer closes
    lastFocusedRef.current = trigger ?? document.activeElement
    setActiveIndex(index)
  }

  // Keyboard support, scroll lock and focus handling while the lightbox is open
  useEffect(() => {
    if (!isOpen) return undefined

    document.body.classList.add('no-scroll')
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      } else if (event.key === 'ArrowRight') {
        step(1)
      } else if (event.key === 'ArrowLeft') {
        step(-1)
      } else if (event.key === 'Tab') {
        // Keep focus inside the dialog
        const focusable = dialogRef.current?.querySelectorAll('button')
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('no-scroll')
    }
  }, [isOpen, close, step])

  // Return focus to the tile that opened the lightbox
  useEffect(() => {
    if (isOpen) return
    const previous = lastFocusedRef.current
    if (previous) {
      previous.focus({ preventScroll: true })
      lastFocusedRef.current = null
    }
  }, [isOpen])

  /* ---------- Touch swipe ---------- */
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const deltaX = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) < 45) return
    step(deltaX < 0 ? 1 : -1)
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) close()
  }

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div className="section-head__text">
            <p className="eyebrow" data-reveal>
              Gallery
            </p>
            <h2 id="gallery-title" className="section-title" data-reveal style={{ '--delay': '70ms' }}>
              Take a <em>Look Around.</em>
            </h2>
            <p className="section-lead" data-reveal style={{ '--delay': '140ms' }}>
              A glimpse of the room, the cups and the small joys in between. Select any photo to view
              it full screen.
            </p>
          </div>
          <p className="sample-note" data-reveal style={{ '--delay': '200ms' }}>
            <Info size={14} aria-hidden="true" />
            <span>
              Preview photos are stand-in images. They will be replaced with real Cafe Hannah
              photographs.
            </span>
          </p>
        </header>

        <ul className="gallery__masonry">
          {galleryItems.map((item, index) => (
            <li key={item.src} className="gallery__cell" data-reveal="zoom" style={{ '--delay': `${(index % 4) * 70}ms` }}>
              <button
                type="button"
                className={`g-item g-item--${item.aspect}`}
                onClick={(event) => openAt(index, event.currentTarget)}
                aria-label={`Open photo: ${item.label} — ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <span className="g-item__overlay" aria-hidden="true">
                  <span className="g-item__label">{item.label}</span>
                  <span className="g-item__expand">
                    <Maximize2 size={15} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Fullscreen lightbox ---------- */}
      {isOpen && activeItem && (
        <div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activeItem.label}`}
          onClick={handleBackdropClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="lightbox__top">
            <p className="lightbox__counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')}{' '}
              <span>/ {String(galleryItems.length).padStart(2, '0')}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              className="lightbox__btn"
              onClick={close}
              aria-label="Close gallery"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <figure className="lightbox__figure" key={activeItem.src}>
            <img src={activeItem.src} alt={activeItem.alt} draggable="false" />
            <figcaption className="lightbox__caption">
              <span className="lightbox__label">{activeItem.label}</span>
              <span className="lightbox__text">{activeItem.caption}</span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
