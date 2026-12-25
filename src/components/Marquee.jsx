import { Sparkles } from 'lucide-react'
import './Marquee.css'

const WORDS = ['Good Coffee', 'Slow Moments', 'Matcha', 'Light Bites', 'Better Days', 'I.C. Colony']

// Decorative scrolling ribbon between sections (pure CSS animation)
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__row" key={copy}>
            {WORDS.map((word) => (
              <span className="marquee__item" key={word}>
                {word}
                <Sparkles className="marquee__star" size={20} strokeWidth={1.4} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
