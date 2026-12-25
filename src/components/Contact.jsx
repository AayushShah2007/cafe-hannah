import {
  ArrowUpRight,
  Clock,
  Info,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react'
import { cafeData } from '../data/cafeData.js'
import './Contact.css'

export default function Contact() {
  const { address, rating, maps, phone, instagram, hours } = cafeData
  const hasDirectContact = Boolean(phone || instagram || hours)

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            Find Us
          </p>
          <h2 id="contact-title" className="section-title" data-reveal style={{ '--delay': '70ms' }}>
            Come Find <em>Your Coffee Corner.</em>
          </h2>
        </header>

        <div className="contact__grid">
          {/* ---------- Address + actions ---------- */}
          <div className="contact__info" data-reveal>
            <div className="contact__address">
              <span className="contact__icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <h3 className="contact__name">{cafeData.name}</h3>
                <address className="contact__lines">
                  {address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>

            <p
              className="contact__rating"
              aria-label={`Rated ${rating.value} out of 5 from ${rating.count} ${rating.source} ratings`}
            >
              <Star size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              <strong>{rating.value}/5</strong>
              <span>
                · {rating.count} {rating.source} ratings
              </span>
            </p>

            {/* Verified details appear only when added to src/data/cafeData.js */}
            {hasDirectContact && (
              <div className="contact__facts">
                {hours && (
                  <div className="contact__fact">
                    <span className="contact__icon" aria-hidden="true">
                      <Clock size={17} />
                    </span>
                    <div>
                      <p className="contact__fact-label">Opening hours</p>
                      {hours.map((slot) => (
                        <p key={slot.days} className="contact__fact-value">
                          {slot.days} · {slot.time}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {phone && (
                  <a className="contact__fact contact__fact--link" href={phone.href}>
                    <span className="contact__icon" aria-hidden="true">
                      <Phone size={17} />
                    </span>
                    <span className="contact__fact-value">{phone.label}</span>
                  </a>
                )}

                {instagram && (
                  <a
                    className="contact__fact contact__fact--link"
                    href={instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact__icon" aria-hidden="true">
                      <Instagram size={17} />
                    </span>
                    <span className="contact__fact-value">{instagram.label}</span>
                  </a>
                )}
              </div>
            )}

            <div className="contact__actions">
              <a
                className="btn btn--primary"
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
              <a
                className="btn btn--ghost"
                href={maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                See on Google Maps
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>

            {!hasDirectContact && (
              <p className="contact__pending">
                <Info size={14} aria-hidden="true" />
                Opening hours, phone number and Instagram will be listed here once confirmed.
              </p>
            )}

            <p className="contact__tagline">Your next coffee break is closer than you think.</p>
          </div>

          {/* ---------- Map ---------- */}
          <div className="contact__map" data-reveal style={{ '--delay': '120ms' }}>
            <iframe
              title={`Google Map showing the location of ${cafeData.name} in I.C. Colony, Borivali West, Mumbai`}
              src={maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="contact__map-card"
              href={maps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__map-icon" aria-hidden="true">
                <MapPin size={16} />
              </span>
              <span className="contact__map-text">
                <strong>{cafeData.name}</strong>
                <span>I.C. Colony, Borivali West</span>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
