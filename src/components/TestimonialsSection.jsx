import { useState, useEffect } from 'react'
import Reveal from './Reveal'
import { TESTIMONIALS } from '../data/brand'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [animKey, setAnimKey] = useState(0)

  const goTo = (i) => {
    setActive(i)
    setAnimKey((k) => k + 1)
  }

  useEffect(() => {
    const t = setInterval(() => {
      setActive((a) => (a + 1) % TESTIMONIALS.length)
      setAnimKey((k) => k + 1)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const t = TESTIMONIALS[active]

  return (
    <section className="py-24 px-8" style={{ background: '#0d0a08' }}>
      <div className="max-w-[820px] mx-auto">
        <Reveal className="text-center mb-16">
          <p className="eyebrow">Client Love</p>
          <h2
            className="section-headline"
            style={{ fontSize: 'clamp(32px, 4.5vw, 54px)' }}
          >
            What Our Clients <em>Say</em>
          </h2>
        </Reveal>

        {/* Card */}
        <div
          key={animKey}
          className="text-center rounded-lg p-10 md:p-14 relative animate-testi-fade"
          style={{
            background: 'rgba(196,155,120,0.05)',
            border: '1px solid rgba(196,155,120,0.12)',
          }}
        >
          {/* Quote mark */}
          <div
            className="font-playfair text-[72px] text-gold/15 leading-none mb-4 select-none"
            aria-hidden="true"
          >
            "
          </div>

          <p
            className="font-cormorant italic text-cream/85 leading-[1.75] mb-10"
            style={{ fontSize: 'clamp(18px, 2.2vw, 22px)' }}
          >
            {t.text}
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #c49b78, #a07855)' }}
            >
              <span className="font-playfair text-[18px] font-bold text-white">{t.name[0]}</span>
            </div>
            <div className="text-left">
              <p className="font-cormorant text-[15px] font-semibold text-cream mb-0.5">{t.name}</p>
              <p className="font-cormorant text-[11px] tracking-[1.5px] text-gold uppercase m-0">{t.service}</p>
            </div>
            <div className="flex gap-0.5 ml-1">
              {Array(t.stars).fill(null).map((_, i) => (
                <span key={i} className="text-gold text-[14px]">★</span>
              ))}
            </div>
          </div>

          {/* Location */}
          <p className="font-cormorant text-[12px] text-cream/30 tracking-wide mt-4">{t.location}</p>
        </div>

        {/* Dots */}
        <div className="flex gap-3 justify-center mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
              className="rounded-full border-none cursor-pointer transition-all duration-300"
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                background: i === active ? '#c49b78' : 'rgba(196,155,120,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
