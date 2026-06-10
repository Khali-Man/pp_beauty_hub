import ServiceCard from '../components/ServiceCard'
import BookingCTA from '../components/BookingCTA'
import Reveal from '../components/Reveal'
import { SERVICES } from '../data/brand'

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-36 pb-20 px-8"
        style={{
          background: 'linear-gradient(180deg, #050302 0%, #080604 100%)',
          borderBottom: '1px solid rgba(196,155,120,0.08)',
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <p className="eyebrow">Everything We Offer</p>
            <h1
              className="section-headline mb-5"
              style={{ fontSize: 'clamp(44px, 6.5vw, 78px)' }}
            >
              Our <em>Services</em>
            </h1>
            <p className="font-cormorant text-cream/50 max-w-[560px]"
              style={{ fontSize: 'clamp(16px, 1.9vw, 19px)' }}>
              Premium beauty treatments delivered with precision, artistry, and care. Every service designed to elevate your natural beauty and amplify your confidence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-8" style={{ background: '#080604' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Service details list */}
      <section className="py-20 px-8" style={{ background: '#050302' }}>
        <div className="max-w-[1200px] mx-auto">
          <Reveal className="text-center mb-16">
            <p className="eyebrow">Details</p>
            <h2
              className="section-headline"
              style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
            >
              What's Included
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.07}>
                <div
                  className="flex gap-5 p-6 rounded-sm"
                  style={{
                    background: 'rgba(196,155,120,0.04)',
                    border: '1px solid rgba(196,155,120,0.1)',
                  }}
                >
                  <div className="text-[28px] flex-shrink-0 mt-1">{s.icon}</div>
                  <div>
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <h3 className="font-playfair text-[20px] text-cream font-semibold">{s.name}</h3>
                      <span
                        className="font-cormorant text-[10px] tracking-[2px] uppercase px-3 py-1 rounded-full"
                        style={{
                          background: 'rgba(5,3,2,0.6)',
                          border: `1px solid ${s.accent}40`,
                          color: s.accent,
                        }}
                      >
                        {s.duration}
                      </span>
                    </div>
                    <p className="font-cormorant text-[14px] text-cream/50 leading-relaxed mb-2">{s.desc}</p>
                    <p
                      className="font-cormorant text-[11px] tracking-[2px] uppercase"
                      style={{ color: s.accent }}
                    >
                      {s.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
