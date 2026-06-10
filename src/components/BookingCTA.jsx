import Reveal from './Reveal'
import { WA_LINK } from '../data/brand'
import lashLuxury from '../assets/lashLuxury.jpg'

export default function BookingCTA() {
  return (
    <section className="relative py-32 px-8 overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${lashLuxury})`,
          filter: 'brightness(0.16) saturate(0.7)',
        }}
      />
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(196,155,120,0.09) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 max-w-[720px] mx-auto text-center">
        <Reveal>
          <p className="eyebrow">Get Started</p>
          <h2
            className="section-headline mb-5"
            style={{ fontSize: 'clamp(36px, 5vw, 66px)' }}
          >
            Ready for Your <em>Beauty Upgrade?</em>
          </h2>
          <p className="font-cormorant text-cream/60 leading-relaxed mb-12"
            style={{ fontSize: 'clamp(16px, 2vw, 20px)' }}>
            Book your appointment today and experience why PP Beauty Hub is Lagos' most-trusted beauty destination. Walk in confident. Walk out transformed.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Book Appointment
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#c49b78">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.114.553 4.1 1.522 5.827L.057 23.61a.75.75 0 00.92.914l5.923-1.55A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.702 9.702 0 01-4.98-1.374l-.356-.214-3.698.968.986-3.598-.233-.371A9.7 9.7 0 012.25 12c0-5.376 4.374-9.75 9.75-9.75s9.75 4.374 9.75 9.75-4.374 9.75-9.75 9.75z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
