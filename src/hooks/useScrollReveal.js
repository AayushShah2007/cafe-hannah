import { useEffect } from 'react'

// Adds `.is-in` to every [data-reveal] element as it scrolls into view.
// A MutationObserver also covers content added later (search results, filters).
// Respects `prefers-reduced-motion` and falls back to visible content.
export default function useScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      document
        .querySelectorAll('[data-reveal]')
        .forEach((el) => el.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    // Local to this effect run, so a re-run (React StrictMode) observes again
    const seen = new WeakSet()

    const observe = (el) => {
      if (seen.has(el)) return
      seen.add(el)
      observer.observe(el)
    }

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(observe)
    }

    scan()

    const mutationObserver = new MutationObserver(scan)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
