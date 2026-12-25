import { useEffect, useRef } from 'react'
import './MenuParticles.css'

const TAU = Math.PI * 2
const random = (min, max) => min + Math.random() * (max - min)

// Drifting coffee dust and a few slow coffee beans, only for the menu board.
// The wrapper covers the dark menu section and clips its content, so the
// canvas sticks inside that section only and never draws over other sections.
// The motion stops when the section is off screen.
export default function MenuParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dust = []
    let beans = []
    let frame = 0
    let last = 0
    let inView = false
    let destroyed = false

    const seed = () => {
      const dustCount = Math.round(Math.min(40, Math.max(14, (width * height) / 30000)))
      dust = Array.from({ length: dustCount }, () => ({
        baseX: Math.random() * width,
        y: Math.random() * height,
        r: random(0.9, 3.4),
        vy: random(0.08, 0.3),
        sway: random(10, 34),
        swaySpeed: random(0.00015, 0.0005),
        phase: Math.random() * TAU,
        alpha: random(0.14, 0.42),
      }))

      const beanCount = width < 640 ? 6 : 11
      beans = Array.from({ length: beanCount }, () => ({
        baseX: Math.random() * width,
        y: Math.random() * height,
        size: random(5, 9.5),
        rot: Math.random() * TAU,
        spin: random(-0.00035, 0.00035),
        vy: random(0.06, 0.18),
        sway: random(14, 30),
        phase: Math.random() * TAU,
        alpha: random(0.2, 0.38),
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (!frame) draw(performance.now())
    }

    const draw = (time) => {
      frame = 0
      if (destroyed || !inView) return
      frame = requestAnimationFrame(draw)
      if (time - last < 32) return // about 30 fps is plenty for slow dust
      const dt = Math.min((time - last) / 16.67, 3)
      last = time

      ctx.clearRect(0, 0, width, height)

      // Soft drifting dust
      for (const p of dust) {
        p.y -= p.vy * dt
        if (p.y < -10) {
          p.y = height + 10
          p.baseX = Math.random() * width
        }
        const x = p.baseX + Math.sin(time * p.swaySpeed + p.phase) * p.sway
        ctx.beginPath()
        ctx.fillStyle = `rgba(236, 216, 186, ${p.alpha})`
        ctx.shadowColor = 'rgba(236, 216, 186, 0.55)'
        ctx.shadowBlur = p.r * 3
        ctx.arc(x, p.y, p.r, 0, TAU)
        ctx.fill()
      }

      // Slow coffee beans
      for (const b of beans) {
        b.y -= b.vy * dt
        b.rot += b.spin * dt * 16
        if (b.y < -24) {
          b.y = height + 24
          b.baseX = Math.random() * width
        }
        const x = b.baseX + Math.sin(time * 0.00018 + b.phase) * b.sway
        ctx.save()
        ctx.translate(x, b.y)
        ctx.rotate(b.rot)
        ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.fillStyle = `rgba(190, 152, 112, ${b.alpha})`
        ctx.ellipse(0, 0, b.size, b.size * 0.66, 0, 0, TAU)
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.beginPath()
        ctx.strokeStyle = `rgba(247, 243, 235, ${b.alpha * 0.85})`
        ctx.lineWidth = 1
        ctx.moveTo(-b.size * 0.62, 0)
        ctx.quadraticCurveTo(0, b.size * 0.32, b.size * 0.62, 0)
        ctx.stroke()
        ctx.restore()
      }
    }

    const start = () => {
      if (!frame && inView) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }

    resize()
    window.addEventListener('resize', resize)

    // Only run while the menu canvas is on screen
    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting
          if (inView) start()
          else if (frame) {
            cancelAnimationFrame(frame)
            frame = 0
            ctx.clearRect(0, 0, width, height)
          }
        },
        { rootMargin: '10% 0px' },
      )
      observer.observe(canvas)
    } else {
      inView = true
      start()
    }

    return () => {
      destroyed = true
      if (frame) cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="menu-particles" aria-hidden="true">
      <canvas ref={canvasRef} className="menu-particles__canvas" />
    </div>
  )
}
