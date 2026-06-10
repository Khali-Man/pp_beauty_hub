import { useState } from 'react'
import Reveal from '../components/Reveal'
import { SERVICES, WA_LINK, IG_LINK, TIKTOK_LINK } from '../data/brand'

const CONTACT_INFO = [
  { icon: '📍', label: 'Location', value: 'Ago Palace Way, Lagos, Nigeria', href: null },
  { icon: '📱', label: 'WhatsApp / Call', value: '09033070470', href: WA_LINK },
  { icon: '📸', label: 'Instagram', value: '@pp_beautyhub', href: IG_LINK },
  { icon: '🎵', label: 'TikTok', value: '@pp_beautyhub', href: TIKTOK_LINK },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hi PP Beauty Hub! I'd like to book an appointment.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}${form.message ? `\nMessage: ${form.message}` : ''}`
    window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
  }

  return (
    <>
      <section className="pt-36 pb-24 px-8" style={{ background: '#080604' }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
            {/* Left: Info */}
            <Reveal direction="left">
              <p className="eyebrow">Get In Touch</p>
              <h1
                className="section-headline mb-6"
                style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
              >
                Let's Make You <em>Beautiful.</em>
              </h1>
              <p className="font-cormorant text-cream/55 leading-relaxed mb-12"
                style={{ fontSize: 'clamp(15px, 1.8vw, 18px)' }}>
                Ready to book? Fill the form and we'll connect with you instantly on WhatsApp. Walk in as you are. Walk out transformed.
              </p>

              {/* Contact items */}
              <div className="space-y-7">
                {CONTACT_INFO.map(({ icon, label, value, href }) => (
                  <div key={label} className="flex gap-5 items-start">
                    <span className="text-[22px] flex-shrink-0 mt-0.5">{icon}</span>
                    <div>
                      <p className="font-cormorant text-[10px] tracking-[2.5px] text-gold uppercase mb-1">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-cormorant text-[16px] text-cream/70 no-underline hover:text-gold transition-colors duration-300"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-cormorant text-[16px] text-cream/70 m-0">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-10">
                {[
                  { label: 'Instagram', href: IG_LINK },
                  { label: 'TikTok', href: TIKTOK_LINK },
                  { label: 'WhatsApp', href: WA_LINK },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-cormorant text-[11px] tracking-[1.5px] uppercase no-underline px-4 py-2 rounded-full transition-all duration-300 hover:bg-gold/10 hover:border-gold/40"
                    style={{
                      color: '#c49b78',
                      border: '1px solid rgba(196,155,120,0.2)',
                    }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </Reveal>

            {/* Right: Form */}
            <Reveal direction="right" delay={0.15}>
              <div
                className="rounded-lg p-10"
                style={{
                  background: 'rgba(196,155,120,0.04)',
                  border: '1px solid rgba(196,155,120,0.12)',
                }}
              >
                {!sent ? (
                  <>
                    <h3 className="font-playfair text-[26px] text-cream font-semibold mb-8">Book via WhatsApp</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name */}
                      <div>
                        <label className="font-cormorant text-[10px] tracking-[2.5px] text-gold uppercase block mb-2">
                          Your Name *
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Chiamaka"
                          className="w-full font-cormorant text-[15px] text-cream placeholder-cream/25 outline-none rounded-sm px-4 py-3.5 transition-all duration-300 focus:border-gold/50"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(196,155,120,0.2)',
                          }}
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="font-cormorant text-[10px] tracking-[2.5px] text-gold uppercase block mb-2">
                          Phone Number *
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="e.g. 08012345678"
                          className="w-full font-cormorant text-[15px] text-cream placeholder-cream/25 outline-none rounded-sm px-4 py-3.5 transition-all duration-300 focus:border-gold/50"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(196,155,120,0.2)',
                          }}
                        />
                      </div>

                      {/* Service */}
                      <div>
                        <label className="font-cormorant text-[10px] tracking-[2.5px] text-gold uppercase block mb-2">
                          Service *
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          required
                          className="w-full font-cormorant text-[15px] text-cream/80 outline-none rounded-sm px-4 py-3.5 cursor-pointer"
                          style={{
                            background: '#1a1210',
                            border: '1px solid rgba(196,155,120,0.2)',
                          }}
                        >
                          <option value="">Select a service...</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="font-cormorant text-[10px] tracking-[2.5px] text-gold uppercase block mb-2">
                          Message (optional)
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={3}
                          placeholder="Any additional notes or preferences..."
                          className="w-full font-cormorant text-[15px] text-cream placeholder-cream/25 outline-none rounded-sm px-4 py-3.5 resize-none"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(196,155,120,0.2)',
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-gold w-full text-center py-4 mt-2"
                        style={{ display: 'block' }}
                      >
                        Send via WhatsApp →
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-16">
                    <div className="text-[56px] mb-4">✨</div>
                    <h4 className="font-playfair text-[26px] text-gold mb-3">WhatsApp Opened!</h4>
                    <p className="font-cormorant text-[17px] text-cream/55 leading-relaxed mb-8">
                      Complete your booking in WhatsApp. We can't wait to see you at PP Beauty Hub!
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="btn-ghost"
                    >
                      Book Another Service
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
