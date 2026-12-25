import { useEffect, useRef } from 'react'
import { ChevronRight, Info, X } from 'lucide-react'
import {
  categoryLabel,
  formatItemPrice,
  formatPrice,
  getPairings,
  groupLabel,
} from '../data/menuData.js'
import { getDishPhoto } from '../data/menuImages.js'
import './DishCard.css'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Dish card dialog: photo, name, price, what the dish has, options and
// "Goes well with" suggestions that open the suggested dish in the same card.
export default function DishCard({ item, onClose, onSelect, triggerRef }) {
  const dialogRef = useRef(null)
  const cardRef = useRef(null)
  const scrollRef = useRef(null)
  const closeRef = useRef(null)
  const wasOpenRef = useRef(false)

  const photo = getDishPhoto(item)
  const priceText = formatItemPrice(item)
  const familyLabel = categoryLabel(item.category)
  const sectionLabel = groupLabel(item.category, item.group)
  const dietLabel =
    typeof item.veg === 'boolean'
      ? item.veg
        ? item.dietLabel || 'Vegetarian'
        : item.dietLabel || 'Non-vegetarian'
      : null
  const pairings = getPairings(item, 3)

  // Lock page scroll, focus the close button and handle keyboard while open
  useEffect(() => {
    if (!item) return undefined

    document.body.classList.add('no-scroll')
    if (!wasOpenRef.current) {
      wasOpenRef.current = true
      closeRef.current?.focus()
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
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
  }, [item, onClose])

  // Focus the dialog once on open
  useEffect(() => {
    if (item && cardRef.current) {
      wasOpenRef.current = true
      window.setTimeout(() => closeRef.current?.focus(), 30)
    }
  }, [item])

  // Return focus to the menu row that opened the card
  useEffect(
    () => () => {
      const trigger = triggerRef?.current
      if (trigger && typeof trigger.focus === 'function') {
        trigger.focus({ preventScroll: true })
      }
    },
    [triggerRef],
  )

  if (!item) return null

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const handleSelect = (nextId) => {
    onSelect(nextId)
    window.setTimeout(() => {
      scrollRef.current?.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      const title = cardRef.current?.querySelector('#dish-title')
      if (title) {
        title.setAttribute('tabindex', '-1')
        title.focus({ preventScroll: true })
      }
    }, 40)
  }

  return (
    <div
      ref={dialogRef}
      className="dish-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-title"
      onClick={handleBackdropClick}
    >
      <div className="dish-card" ref={cardRef}>
        <div className="dish-card__bar">
          <span className="dish-card__bar-label">Dish details</span>
          <button
            ref={closeRef}
            type="button"
            className="dish-card__close"
            onClick={onClose}
            aria-label="Close dish details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="dish-card__scroll" ref={scrollRef}>
        <div className="dish-card__top">
          <figure className="dish-card__media">
            <img src={photo.src} alt={photo.alt} width="680" height="680" decoding="async" />
            <figcaption className="dish-card__photo-note">Placeholder photo</figcaption>
          </figure>

          <div className="dish-card__info">
            <p className="dish-card__eyebrow">
              {familyLabel}
              {sectionLabel ? ` · ${sectionLabel}` : ''}
            </p>

            <h3 id="dish-title" className="dish-card__name">
              {item.name}
              {typeof item.veg === 'boolean' && (
                <span
                  className={`veg-mark ${item.veg ? 'veg-mark--veg' : 'veg-mark--nonveg'}`}
                  role="img"
                  aria-label={dietLabel}
                  title={dietLabel}
                />
              )}
            </h3>

            <p className="dish-card__price" aria-label={`Price ${priceText}`}>
              {priceText}
            </p>

            {item.description && (
              <div className="dish-card__block">
                <h4 className="dish-card__label">What&rsquo;s in it</h4>
                <p className="dish-card__desc">{item.description}</p>
              </div>
            )}

            {Array.isArray(item.variants) && item.variants.length > 0 && (
              <div className="dish-card__block">
                <h4 className="dish-card__label">Options</h4>
                <ul className="dish-card__options">
                  {item.variants.map((variant) => (
                    <li key={variant.label}>
                      <span>{variant.label}</span>
                      <strong>{formatPrice(variant.price)}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.detail && (
              <div className="dish-card__block">
                <h4 className="dish-card__label">Approx. nutrition</h4>
                <p className="dish-card__detail">{item.detail}</p>
              </div>
            )}

            {Array.isArray(item.steps) && item.steps.length > 0 && (
              <div className="dish-card__block">
                <h4 className="dish-card__label">How to build it</h4>
                <ol className="dish-card__steps">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            <dl className="dish-card__facts">
              <div>
                <dt>Menu section</dt>
                <dd>{familyLabel}</dd>
              </div>
              {sectionLabel && (
                <div>
                  <dt>Sub-section</dt>
                  <dd>{sectionLabel}</dd>
                </div>
              )}
              {dietLabel && (
                <div>
                  <dt>Diet</dt>
                  <dd>{dietLabel}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        {pairings.length > 0 && (
          <section className="dish-card__pairing" aria-labelledby="pairing-title">
            <div className="dish-card__pairing-head">
              <h4 id="pairing-title" className="dish-card__pairing-title">
                Goes well with
              </h4>
              <p className="dish-card__pairing-note">Tasty pairings from the menu</p>
            </div>

            <ul className="dish-pair">
              {pairings.map((suggestion) => {
                const suggestionPhoto = getDishPhoto(suggestion)
                const suggestionPrice = formatItemPrice(suggestion)
                return (
                  <li key={suggestion.id}>
                    <button
                      type="button"
                      className="dish-pair__card"
                      onClick={() => handleSelect(suggestion.id)}
                      aria-label={`Open ${suggestion.name}, ${suggestionPrice}`}
                    >
                      <span className="dish-pair__media">
                        <img
                          src={suggestionPhoto.src}
                          alt={suggestionPhoto.alt}
                          width="680"
                          height="680"
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="dish-pair__body">
                        <span className="dish-pair__name">{suggestion.name}</span>
                        <span className="dish-pair__price">{suggestionPrice}</span>
                      </span>
                      <ChevronRight className="dish-pair__arrow" size={16} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <p className="dish-card__foot">
          <Info size={13} aria-hidden="true" />
          <span>
            Menu and prices from Cafe Hannah&rsquo;s published menu (Swiggy Dineout, December 2026).
            Photos are placeholders. Pairings are serving ideas, not café recommendations.
          </span>
        </p>
        </div>
      </div>
    </div>
  )
}
