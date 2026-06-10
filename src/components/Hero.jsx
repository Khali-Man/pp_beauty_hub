import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { WA_LINK } from '../data/brand'
import lashLuxury from '../assets/lashLuxury.jpg'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80)
    return () => clearTimeout(t)
  }, [])

  const line = (delay, children, style = {}) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'none' : 'translateY(32px)',
    transition: `opacity 1s ease ${delay}s, transform 1s ease ${delay}s`,
    ...style,
  })

  return (
    <section className="relative flex items-center overflow-hidden" style={{ height: '100vh', minHeight: 620 }}>
      {/* BG Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${lashLuxury})`,
          backgroundPosition: 'center 25%',
          transform: 'scale(1.04)',
        }}
      />

      {/* Overlays */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(110deg, rgba(5,3,2,0.88) 0%, rgba(5,3,2,0.60) 55%, rgba(5,3,2,0.22) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 80%, rgba(196,155,120,0.10) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-8">
        <div className="max-w-[700px]">
          {/* Eyebrow */}
          <div style={line(0.2)}>
            <p className="font-cormorant text-[11px] tracking-[6px] text-gold uppercase mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-gold/60" />
              Lagos · Premium Beauty
            </p>
          </div>

          {/* Headline */}
          <div style={line(0.4)}>
            <h1 className="font-playfair font-bold text-cream leading-[1.04] tracking-tight"
              style={{ fontSize: 'clamp(46px, 7.5vw, 92px)', marginBottom: 6 }}>
              Beauty That
            </h1>
          </div>
          <div style={line(0.52)}>
            <h1 className="font-playfair font-bold leading-[1.04] tracking-tight"
              style={{ fontSize: 'clamp(46px, 7.5vw, 92px)', marginBottom: 6, color: '#f5ede4' }}>
              Speaks{' '}
              <em className="text-gold not-italic">Before</em>
            </h1>
          </div>
          <div style={line(0.64)}>
            <h1 className="font-playfair font-bold text-cream leading-[1.04] tracking-tight"
              style={{ fontSize: 'clamp(46px, 7.5vw, 92px)', marginBottom: 36 }}>
              You Do.
            </h1>
          </div>

          {/* Subtext */}
          <div style={line(0.82)}>
            <p className="font-cormorant text-cream/65 leading-[1.75] mb-10"
              style={{ fontSize: 'clamp(16px, 2.2vw, 20px)', maxWidth: 520 }}>
              From flawless lashes to confidence-boosting beauty treatments, Polish &amp; Pamper helps you look and feel your absolute best.
            </p>
          </div>

          {/* CTAs */}
          <div style={line(1.0)} className="flex flex-wrap gap-4">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Book Appointment
            </a>
            <Link to="/services" className="btn-ghost">
              View Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: loaded ? 0.7 : 0, transition: 'opacity 1s ease 1.5s' }}
      >
        <span className="font-cormorant text-[9px] tracking-[4px] text-gold/60 uppercase">Scroll</span>
        <div
          className="w-px bg-gradient-to-b from-gold/80 to-transparent animate-scroll-pulse"
          style={{ height: 52, transformOrigin: 'top' }}
        />
      </div>
    </section>
  )
}
