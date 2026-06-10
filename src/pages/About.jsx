import Reveal from '../components/Reveal'
import BookingCTA from '../components/BookingCTA'
import lashTreatment from '../assets/lashTreatment.jpg'
import bracesPink from '../assets/bracesPink.jpg'

const VALUES = [
  { icon: '💎', title: 'Premium Quality', desc: 'We use only the finest products and tools, because you deserve nothing but the best.' },
  { icon: '🛡️', title: 'Safe & Hygienic', desc: 'Every station sterilized. Every tool sanitized. Your safety is our non-negotiable standard.' },
  { icon: '✨', title: 'Expert Technicians', desc: 'Trained specialists who care deeply about precision, artistry, and your satisfaction.' },
  { icon: '🌟', title: 'Visible Results', desc: "Every treatment delivers a transformation you\'ll see — and feel — from the very first visit." },
]

export default function About() {
  return (
    <>
      {/* Story section */}
      <section className="pt-36 pb-20 px-8" style={{ background: '#080604' }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Text */}
            <Reveal direction="left">
              <p className="eyebrow">Our Story</p>
              <h1
                className="section-headline mb-7"
                style={{ fontSize: 'clamp(34px, 4.5vw, 58px)' }}
              >
                Built on Beauty.<br />
                <em>Driven by Confidence.</em>
              </h1>
              <p className="font-cormorant text-cream/60 leading-relaxed mb-5"
                style={{ fontSize: 'clamp(15px, 1.7vw, 18px)' }}>
                Polish &amp; Pamper Beauty Hub started with one vision: help women in Lagos look and feel their absolute best. What began as a lash studio on Ago Palace Way quickly became one of the most talked-about beauty destinations in the city.
              </p>
              <p className="font-cormorant text-cream/60 leading-relaxed mb-5"
                style={{ fontSize: 'clamp(15px, 1.7vw, 18px)' }}>
                Known for our signature lash extensions and bold fashion braces, we expanded into teeth whitening, body waxing, piercing, and scalp treatments — each service crafted to elevate your natural beauty.
              </p>
              <p className="font-cormorant text-cream/60 leading-relaxed mb-10"
                style={{ fontSize: 'clamp(15px, 1.7vw, 18px)' }}>
                Today, PP Beauty Hub has a thriving TikTok community of over 88K likes and a reputation that speaks for itself. We've built something Lagos didn't have before — a luxury beauty experience that feels genuinely premium.
              </p>

              {/* Mini stats */}
              <div className="flex gap-10 flex-wrap">
                {[['500+', 'Clients'], ['1,200+', 'Sessions'], ['4.9★', 'Rating']].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-playfair text-[34px] font-bold text-gold leading-none">{n}</div>
                    <div className="font-cormorant text-[11px] tracking-[2px] text-cream/35 uppercase mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Image */}
            <Reveal direction="right" delay={0.15}>
              <div className="relative">
                <img
                  src={lashTreatment}
                  alt="PP Beauty Hub treatment"
                  className="w-full rounded-sm block"
                  style={{ filter: 'brightness(0.9)' }}
                />
                {/* Floating card */}
                <div
                  className="absolute -bottom-6 -right-5 px-7 py-5 rounded-sm shadow-2xl"
                  style={{ background: 'linear-gradient(135deg, #c49b78, #a07855)' }}
                >
                  <p className="font-playfair text-[17px] text-white italic m-0">Beauty. Confidence. You.</p>
                </div>
                {/* Decorative border */}
                <div
                  className="absolute -top-4 -left-4 w-24 h-24 rounded-sm"
                  style={{ border: '2px solid rgba(196,155,120,0.2)' }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-8" style={{ background: '#050302' }}>
        <div className="max-w-[1100px] mx-auto">
          <Reveal className="text-center mb-16">
            <p className="eyebrow">Our Promise</p>
            <h2
              className="section-headline"
              style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
            >
              Why Choose <em>PP Beauty Hub?</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div
                  className="p-8 rounded-sm h-full"
                  style={{
                    background: 'rgba(196,155,120,0.04)',
                    border: '1px solid rgba(196,155,120,0.1)',
                  }}
                >
                  <div className="text-[32px] mb-5">{v.icon}</div>
                  <h3 className="font-playfair text-[19px] font-semibold text-cream mb-3">{v.title}</h3>
                  <p className="font-cormorant text-[15px] text-cream/50 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TikTok story */}
      <section className="py-24 px-8" style={{ background: '#0d0a08' }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <img
                src={bracesPink}
                alt="PP Beauty Hub results"
                className="w-full rounded-sm block"
                style={{ filter: 'brightness(0.85)' }}
              />
            </Reveal>
            <Reveal direction="right" delay={0.15}>
              <p className="eyebrow">Our Community</p>
              <h2
                className="section-headline mb-6"
                style={{ fontSize: 'clamp(32px, 4vw, 50px)' }}
              >
                From Lagos to <em>Viral.</em>
              </h2>
              <p className="font-cormorant text-cream/60 leading-relaxed mb-5"
                style={{ fontSize: 'clamp(15px, 1.7vw, 18px)' }}>
                PP Beauty Hub did not wait for Lagos to find them — they went viral on TikTok by showing the real transformation. Real clients. Real results. And a community that keeps coming back.
              </p>
              <p className="font-cormorant text-cream/60 leading-relaxed mb-10"
                style={{ fontSize: 'clamp(15px, 1.7vw, 18px)' }}>
                Our most-watched video hit 471.9K views. Influencers trust us with their smiles. And every new client walks out a brand ambassador.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="https://www.tiktok.com/@pp_beautyhub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Follow on TikTok
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
