import { Armchair, Coffee, HeartHandshake } from 'lucide-react'
import { cafeData } from '../data/cafeData.js'
import './WhyVisit.css'

const ICONS = {
  armchair: Armchair,
  coffee: Coffee,
  heart: HeartHandshake,
}

export default function WhyVisit() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head why__head">
          <p className="eyebrow" data-reveal>
            Why Visit Us
          </p>
          <h2 id="why-title" className="section-title" data-reveal style={{ '--delay': '70ms' }}>
            Three Simple Reasons to <em>Stay a While.</em>
          </h2>
        </header>

        <ul className="why__grid">
          {cafeData.whyVisit.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Coffee
            return (
              <li
                key={item.title}
                className="why__item"
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
              >
                <span className="why__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.5} />
                </span>
                <div className="why__body">
                  <h3 className="why__name">{item.title}</h3>
                  <p className="why__text">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
