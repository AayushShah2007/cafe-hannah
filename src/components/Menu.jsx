import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Blend,
  CakeSlice,
  ChevronRight,
  Citrus,
  Coffee,
  Info,
  Leaf,
  Plus,
  Salad,
  Sandwich,
  Search,
  SearchX,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import {
  categoryLabel,
  formatItemPrice,
  formatPrice,
  groupLabel,
  menuCategories,
  menuItems,
} from '../data/menuData.js'
import { getDishPhoto } from '../data/menuImages.js'
import DishCard from './DishCard.jsx'
import MenuParticles from './MenuParticles.jsx'
import './Menu.css'

const CATEGORY_ICONS = {
  coffee: Coffee,
  leaf: Leaf,
  citrus: Citrus,
  blend: Blend,
  utensils: UtensilsCrossed,
  salad: Salad,
  sandwich: Sandwich,
  cake: CakeSlice,
  plus: Plus,
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Everything a search can match for one item
const searchText = (item) =>
  [
    item.name,
    item.description,
    item.detail,
    ...(item.variants ?? []).map((variant) => variant.label),
    ...(item.steps ?? []),
    item.tag,
    categoryLabel(item.category),
    groupLabel(item.category, item.group),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

// Highlights the search words inside a piece of text
function Highlight({ text, tokens }) {
  if (!tokens.length) return text
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'ig')
  const parts = text.split(pattern)
  return parts.map((part, index) =>
    tokens.includes(part.toLowerCase()) ? (
      <mark key={index} className="menu-mark">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

// One row on the menu board: photo, name, veg mark, description, price.
// The whole row is a button that opens the dish card.
function MenuRow({ item, index, tokens = [], showCategory = false, reveal = false, onOpen }) {
  const dietLabel = item.veg ? item.dietLabel || 'Vegetarian' : item.dietLabel || 'Non-vegetarian'
  const priceText = formatItemPrice(item)
  const photo = getDishPhoto(item)
  const hasSteps = Array.isArray(item.steps) && item.steps.length > 0

  return (
    <li
      className="menu-row"
      {...(reveal
        ? { 'data-reveal': 'fade', style: { '--delay': `${Math.min(index, 8) * 45}ms` } }
        : {})}
    >
      <button
        type="button"
        className="menu-row__btn"
        onClick={(event) => onOpen(item.id, event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`${item.name}, ${priceText}. ${item.description ?? ''} Open dish details.`}
      >
        <span className="menu-row__media" aria-hidden="true">
          <img src={photo.src} alt="" width="680" height="680" loading="lazy" decoding="async" />
        </span>

        <span className="menu-row__body">
          <span className="menu-row__line">
            <span className="menu-row__name">
              <Highlight text={item.name} tokens={tokens} />
              {typeof item.veg === 'boolean' && (
                <span
                  className={`veg-mark ${item.veg ? 'veg-mark--veg' : 'veg-mark--nonveg'}`}
                  title={dietLabel}
                />
              )}
            </span>
            <span className="menu-row__dots" aria-hidden="true" />
            <span className="menu-row__price">{priceText}</span>
            <ChevronRight className="menu-row__chevron" size={16} aria-hidden="true" />
          </span>

          {item.description && (
            <span className="menu-row__desc">
              <Highlight text={item.description} tokens={tokens} />
            </span>
          )}

          {Array.isArray(item.variants) && item.variants.length > 0 && (
            <span className="menu-row__variants">
              {item.variants.map((variant) => (
                <span className="menu-row__variant" key={variant.label}>
                  <Highlight text={variant.label} tokens={tokens} />
                  <strong>{formatPrice(variant.price)}</strong>
                </span>
              ))}
            </span>
          )}

          {item.detail && <span className="menu-row__macros">{item.detail}</span>}
          {hasSteps && (
            <span className="menu-row__macros">
              {item.steps.length} easy steps — open for the full bowl guide
            </span>
          )}
          {showCategory && <span className="menu-row__chip">{categoryLabel(item.category)}</span>}
        </span>
      </button>
    </li>
  )
}

const SUGGESTIONS = ['cold coffee', 'matcha', 'fries', 'cupcake', 'dosa']

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(null)
  const [shortSearchHint, setShortSearchHint] = useState(false)

  const searchRef = useRef(null)
  const tabsRef = useRef(null)
  const tabRefs = useRef([])
  const catRefs = useRef({})
  const wasSearching = useRef(false)
  const triggerRef = useRef(null)

  const trimmedQuery = query.trim()
  const tokens = useMemo(
    () => (trimmedQuery ? [...new Set(trimmedQuery.toLowerCase().split(/\s+/))] : []),
    [trimmedQuery],
  )
  const searching = tokens.length > 0

  const results = useMemo(() => {
    if (!tokens.length) return []
    return menuItems.filter((item) => {
      const haystack = searchText(item)
      return tokens.every((token) => haystack.includes(token))
    })
  }, [tokens])

  const openItem = openId ? menuItems.find((item) => item.id === openId) ?? null : null

  const openDish = useCallback((id, trigger) => {
    // Remember the row so focus returns to it when the dish card closes
    triggerRef.current = trigger ?? document.activeElement
    setOpenId(id)
  }, [])

  const closeDish = useCallback(() => setOpenId(null), [])

  // A shorter search hint on narrow phones so the placeholder is not cut off
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 480px)')
    const update = () => setShortSearchHint(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // "/" jumps to the search box from anywhere on the page
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      if (openId) return
      const target = event.target
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return
      event.preventDefault()
      searchRef.current?.focus()
      searchRef.current?.select?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [openId])

  // Scroll-spy: highlight the category that is passing the middle of the screen
  useEffect(() => {
    if (searching) return undefined
    const sections = menuCategories
      .map((category) => catRefs.current[category.id])
      .filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return undefined

    const visibility = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          visibility.set(entry.target.dataset.category, entry.isIntersecting),
        )
        const current = menuCategories.find((category) => visibility.get(category.id))
        if (current) setActiveCategory(current.id)
      },
      { rootMargin: '-34% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [searching])

  // Keep the active pill visible inside the tab strip while scrolling the board
  useEffect(() => {
    if (searching) return
    const tabs = tabsRef.current
    const tabIndex = menuCategories.findIndex((category) => category.id === activeCategory)
    const tab = tabRefs.current[tabIndex]
    if (!tabs || !tab) return
    const tabsRect = tabs.getBoundingClientRect()
    const tabRect = tab.getBoundingClientRect()
    if (tabRect.left < tabsRect.left + 8 || tabRect.right > tabsRect.right - 8) {
      const targetLeft =
        tabs.scrollLeft + (tabRect.left - tabsRect.left) - (tabs.clientWidth - tabRect.width) / 2
      tabs.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }
  }, [activeCategory, searching])

  // When a search starts, bring the menu board (search + results) into view
  useEffect(() => {
    if (searching && !wasSearching.current) {
      document.getElementById('menu')?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    }
    wasSearching.current = searching
  }, [searching])

  const goToCategory = (id) => {
    setActiveCategory(id)

    const tabIndex = menuCategories.findIndex((category) => category.id === id)
    const scrollToSection = () => {
      document.getElementById(`menu-cat-${id}`)?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    if (searching) {
      // Clearing the query re-renders the category list first
      setQuery('')
      window.setTimeout(scrollToSection, 90)
    } else {
      scrollToSection()
    }

    // Centre the clicked pill inside the tab strip (horizontal scroll only,
    // so the page scroll started above is never interrupted)
    const tabs = tabsRef.current
    const tab = tabRefs.current[tabIndex]
    if (tabs && tab) {
      const tabsRect = tabs.getBoundingClientRect()
      const tabRect = tab.getBoundingClientRect()
      const targetLeft =
        tabs.scrollLeft + (tabRect.left - tabsRect.left) - (tabs.clientWidth - tabRect.width) / 2
      tabs.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }
  }

  const clearSearch = () => {
    setQuery('')
    searchRef.current?.focus()
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Escape' && query) {
      event.preventDefault()
      setQuery('')
    }
  }

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-title">
      <MenuParticles />

      <div className="menu-glow" aria-hidden="true">
        <span className="menu-glow__blob menu-glow__blob--one" />
        <span className="menu-glow__blob menu-glow__blob--two" />
        <span className="menu-glow__blob menu-glow__blob--three" />
      </div>

      <div className="container">
        <header className="section-head section-head--split menu-head">
          <div className="section-head__text">
            <p className="eyebrow" data-reveal>
              The Menu Board
            </p>
            <h2 id="menu-title" className="section-title" data-reveal style={{ '--delay': '70ms' }}>
              Something for <em>Every Craving.</em>
            </h2>
            <p className="section-lead" data-reveal style={{ '--delay': '140ms' }}>
              All {menuItems.length} dishes and drinks across {menuCategories.length} sections. Tap
              any dish to see its photo, what&rsquo;s in it, and what goes well with it.
            </p>
          </div>
          <p className="sample-note sample-note--dark" data-reveal style={{ '--delay': '200ms' }}>
            <Info size={14} aria-hidden="true" />
            <span>
              Menu and prices are from Cafe Hannah&rsquo;s own menu, published on Swiggy Dineout
              (checked December 2026). Prices may change — please confirm at the café.
            </span>
          </p>
        </header>
      </div>

      {/* ---------- Sticky search + category bar ---------- */}
      <div className="menu-toolbar">
        <div className="container menu-toolbar__inner">
          <label className="menu-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search the menu</span>
            <input
              ref={searchRef}
              type="search"
              className="menu-search__input"
              placeholder={
                shortSearchHint ? 'Search the menu…' : 'Search the menu — cold coffee, matcha, dosa…'
              }
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              autoComplete="off"
              spellCheck="false"
            />
            {query ? (
              <button
                type="button"
                className="menu-search__clear"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            ) : (
              <kbd className="menu-search__kbd" aria-hidden="true" title="Press / to search">
                /
              </kbd>
            )}
          </label>

          <nav className="menu-tabs" aria-label="Menu categories" ref={tabsRef}>
            {menuCategories.map((category, index) => {
              const count = menuItems.filter((item) => item.category === category.id).length
              const isCurrent = !searching && activeCategory === category.id
              return (
                <button
                  key={category.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  className="menu-tab"
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => goToCategory(category.id)}
                >
                  {category.label}
                  <span className="menu-tab__count" aria-hidden="true">
                    {count}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* ---------- Board body ---------- */}
      <div className="container menu-board">
        {searching ? (
          <div className="menu-results">
            <p className="menu-results__count" aria-live="polite">
              {results.length > 0 ? (
                <>
                  <strong>{results.length}</strong> {results.length === 1 ? 'item' : 'items'} for
                  &ldquo;{trimmedQuery}&rdquo;
                </>
              ) : (
                <>No items found for &ldquo;{trimmedQuery}&rdquo;</>
              )}
            </p>

            {results.length > 0 ? (
              <ul className="menu-list menu-list--results">
                {results.map((item, index) => (
                  <MenuRow
                    key={item.id}
                    item={item}
                    index={index}
                    tokens={tokens}
                    showCategory
                    onOpen={openDish}
                  />
                ))}
              </ul>
            ) : (
              <div className="menu-empty">
                <span className="menu-empty__icon" aria-hidden="true">
                  <SearchX size={26} strokeWidth={1.5} />
                </span>
                <p className="menu-empty__title">Nothing on the board for that search — yet.</p>
                <p className="menu-empty__text">Try one of these instead:</p>
                <div className="menu-empty__chips">
                  {SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="menu-chip"
                      onClick={() => {
                        setQuery(term)
                        searchRef.current?.focus()
                      }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="menu-cats">
            {menuCategories.map((category, catIndex) => {
              const items = menuItems.filter((item) => item.category === category.id)
              const Icon = CATEGORY_ICONS[category.icon] ?? Coffee

              return (
                <section
                  key={category.id}
                  id={`menu-cat-${category.id}`}
                  data-category={category.id}
                  ref={(node) => {
                    catRefs.current[category.id] = node
                  }}
                  className="menu-cat"
                  aria-labelledby={`menu-cat-title-${category.id}`}
                >
                  <header className="menu-cat__head">
                    <span className="menu-cat__index" aria-hidden="true">
                      {String(catIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="menu-cat__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <h3 id={`menu-cat-title-${category.id}`} className="menu-cat__name">
                      {category.label}
                    </h3>
                    <span className="menu-cat__rule" aria-hidden="true" />
                    <span className="menu-cat__count">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </header>

                  {(category.subtitle || category.note) && (
                    <p className="menu-cat__sub">
                      {category.subtitle && <span>{category.subtitle}</span>}
                      {category.note && <em className="menu-cat__note">{category.note}</em>}
                    </p>
                  )}

                  {category.groups ? (
                    category.groups.map((group) => (
                      <div key={group.id} className="menu-group">
                        <h4 className="menu-group__title">
                          <span>{group.label}</span>
                          <span className="menu-group__line" aria-hidden="true" />
                        </h4>
                        <ul className="menu-list">
                          {items
                            .filter((item) => item.group === group.id)
                            .map((item, index) => (
                              <MenuRow
                                key={item.id}
                                item={item}
                                index={index}
                                reveal
                                onOpen={openDish}
                              />
                            ))}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <ul className="menu-list">
                      {items.map((item, index) => (
                        <MenuRow
                          key={item.id}
                          item={item}
                          index={index}
                          reveal
                          onOpen={openDish}
                        />
                      ))}
                    </ul>
                  )}
                </section>
              )
            })}
          </div>
        )}

        <p className="menu-section__foot">
          Menu and prices are reproduced from Cafe Hannah&rsquo;s published menu (Swiggy Dineout,
          December 2026). Descriptions are short tasting notes. A green mark means vegetarian; a red
          mark means the dish contains egg, chicken, ham or other non-vegetarian items. Photos are
          placeholders. Please tell the staff about any allergies.
        </p>
      </div>

      {/* ---------- Dish card dialog ---------- */}
      {openItem && (
        <DishCard item={openItem} onClose={closeDish} onSelect={setOpenId} triggerRef={triggerRef} />
      )}
    </section>
  )
}
