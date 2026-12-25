import { ArrowRight, Coffee, Leaf, Sandwich } from 'lucide-react'
import aboutInterior from '../assets/images/about-interior.webp'
import aboutPour from '../assets/images/about-pour.webp'
import './About.css'

const HIGHLIGHTS = [
  { icon: Coffee, label: 'Coffee & Americano' },
  { icon: Leaf, label: 'Matcha' },
  { icon: Sandwich, label: 'Light bites' },
]

export default function About() {
  return (
    <section id="story" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        {/* ---------- Image composition ---------- */}
        <div className="about__media" data-reveal="left">
          <figure className="about__main">
            <img
              src={aboutInterior}
              alt="Warm café interior with a wooden counter, pendant lights and open shelves"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="about__small">
            <img
              src={aboutPour}
              alt="Steamed milk being poured into a cup of espresso"
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        {/* ---------- Story copy ---------- */}
        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            Our Story
          </p>
          <h2 id="about-title" className="section-title about__title" data-reveal style={{ '--delay': '80ms' }}>
            A Little Place to <em>Slow Down.</em>
          </h2>

          <p className="about__text" data-reveal style={{ '--delay': '150ms' }}>
            Cafe Hannah is a cosy, peaceful coffee café tucked into I.C. Colony, Borivali West. It is
            the kind of place you step into for a quiet moment — and stay a little longer than you
            planned.
          </p>
          <p className="about__text" data-reveal style={{ '--delay': '210ms' }}>
            The focus is simple: good coffee, from a classic Americano to a smooth matcha, with light
            bites for when you are a little peckish. Come alone with a book, meet friends, or simply
            enjoy a calm corner of the neighbourhood.
          </p>

          <ul className="about__tags" data-reveal style={{ '--delay': '270ms' }}>
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="about__tag">
                <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <a href="#gallery" className="link-arrow about__link" data-reveal style={{ '--delay': '330ms' }}>
            Discover Our Space
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
