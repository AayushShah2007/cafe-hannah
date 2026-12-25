import { Info } from 'lucide-react'
import { bestsellers, categoryLabel, formatPrice } from '../data/menuData.js'
import './Bestsellers.css'

export default function Bestsellers() {
  return (
    <section id="bestsellers" className="section bestsellers" aria-labelledby="bestsellers-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div className="section-head__text">
            <p className="eyebrow" data-reveal>
              Cafe Favourites
            </p>
            <h2 id="bestsellers-title" className="section-title" data-reveal style={{ '--delay': '70ms' }}>
              Made to Be <em>Your Favourite.</em>
            </h2>
          </div>
          <p className="sample-note" data-reveal style={{ '--delay': '140ms' }}>
            <Info size={14} aria-hidden="true" />
            <span>
              Four picks from Cafe Hannah&rsquo;s menu, with their menu prices. Picks tagged
              &ldquo;Guest favourite&rdquo; are dishes guests mention in Google reviews.
            </span>
          </p>
        </header>

        <ul className="bestsellers__grid">
          {bestsellers.map((item, index) => (
            <li key={item.id} data-reveal style={{ '--delay': `${index * 80}ms` }}>
              <article className="b-card">
                <figure className="b-card__media">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width="900"
                    height="900"
                    loading="lazy"
                    decoding="async"
                  />
                  {item.tag && <figcaption className="b-card__badge">{item.tag}</figcaption>}
                </figure>

                <div className="b-card__body">
                  <p className="b-card__meta">
                    <span>{categoryLabel(item.category)}</span>
                    {typeof item.price === 'number' && (
                      <span className="b-card__price">{formatPrice(item.price)}</span>
                    )}
                  </p>
                  <h3 className="b-card__name">{item.name}</h3>
                  {item.description && <p className="b-card__desc">{item.description}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
