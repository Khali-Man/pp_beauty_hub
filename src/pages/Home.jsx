import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import ServiceCard from '../components/ServiceCard'
import StatsSection from '../components/StatsSection'
import TransformationSection from '../components/TransformationSection'
import TestimonialsSection from '../components/TestimonialsSection'
import TikTokSection from '../components/TikTokSection'
import BookingCTA from '../components/BookingCTA'
import Reveal from '../components/Reveal'
import { SERVICES } from '../data/brand'

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />

      {/* Services Showcase */}
      <section className="py-24 px-8" style={{ background: '#080604' }}>
        <div className="max-w-[1200px] mx-auto">
          <Reveal className="text-center mb-16">
            <p className="eyebrow">What We Offer</p>
            <h2
              className="section-headline mx-auto mb-4 max-w-[680px]"
              style={{ fontSize: 'clamp(36px, 5vw, 62px)' }}
            >
              Our Signature <em>Services</em>
            </h2>
            <p className="font-cormorant text-cream/50 max-w-[440px] mx-auto"
              style={{ fontSize: 'clamp(15px, 1.8vw, 18px)' }}>
              Every service is a transformation. Every visit leaves you feeling brand new.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="services-section">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <TransformationSection />
      <TestimonialsSection />
      <TikTokSection />
      <BookingCTA />
    </>
  )
}
