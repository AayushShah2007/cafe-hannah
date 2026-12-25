import { ArrowUp, Instagram, MapPin, Phone, Star } from 'lucide-react'
import { cafeData } from '../data/cafeData.js'
import './Footer.css'

export default function Footer() {
  const { address, rating, phone, instagram, hours } = cafeData
  const hasDirectContact = Boolean(phone || instagram || hours)

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer__top">
        {/* ---------- Brand ---------- */}
        <div className="footer__brand">
          <a href="#home" className="brand brand--footer" aria-label="Cafe Hannah — back to top">
            <span className="brand__mark" aria-hidden="true">
              H
            </span>
            <span className="brand__text">
              <span className="brand__cafe">Cafe</span> <span className="brand__hannah">Hannah</span>
            </span>
          </a>
          <p className="footer__desc">
            A cosy, peaceful coffee café in I.C. Colony — made for good coffee, matcha and slow
            moments.
          </p>
          <p className="footer__place">
            <MapPin size={15} aria-hidden="true" />
            Borivali West, Mumbai
          </p>
        </div>

        {/* ---------- Explore ---------- */}
        <nav className="footer__col" aria-label="Footer">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__links">
            {cafeData.footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- Visit ---------- */}
        <div className="footer__col">
          <h3 className="footer__heading">Visit</h3>
          <address className="footer__address">
            {address.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>

          <p className="footer__rating">
            <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            {rating.value} <span>· {rating.count} Google ratings</span>
          </p>

          {/* Verified contact details only — hidden until added to cafeData.js */}
          {hasDirectContact ? (
            <div className="footer__contact">
              {phone && (
                <a href={phone.href} className="footer__contact-link">
                  <Phone size={15} aria-hidden="true" />
                  {phone.label}
                </a>
              )}
              {instagram && (
                <a
                  href={instagram.href}
                  className="footer__contact-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={15} aria-hidden="true" />
                  {instagram.label}
                </a>
              )}
              {hours && (
                <div className="footer__hours">
                  {hours.map((slot) => (
                    <p key={slot.days}>
                      <strong>{slot.days}</strong> · {slot.time}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="footer__pending">
              Phone, opening hours and Instagram will be listed here once confirmed.
            </p>
          )}
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="container footer__bottom">
        <p>© 2026 Cafe Hannah. All rights reserved.</p>
        <p className="footer__care">Designed with care.</p>
        <button type="button" className="to-top" onClick={scrollToTop}>
          <ArrowUp size={16} aria-hidden="true" />
          Back to top
        </button>
      </div>
    </footer>
  )
}
