import { Link } from 'react-router-dom'
import { SERVICES, WA_LINK, TIKTOK_LINK, IG_LINK } from '../data/brand'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="bg-deep border-t border-gold/10">
      <div className="max-w-[1200px] mx-auto px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <Reveal>
            <div className="mb-6">
              <span className="font-playfair text-[36px] font-bold text-gold block leading-none">PP</span>
              <span className="font-cormorant text-[9px] tracking-[4px] text-cream/60 uppercase">Beauty Hub</span>
            </div>
            <p className="font-cormorant text-[15px] text-cream/50 leading-relaxed mb-6">
              Beauty. Confidence. You.<br />
              Lagos' most premium beauty destination, built for women who refuse to settle.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { label: 'IG', href: IG_LINK, title: 'Instagram' },
                { label: 'TT', href: TIKTOK_LINK, title: 'TikTok' },
                { label: 'WA', href: WA_LINK, title: 'WhatsApp' },
              ].map(({ label, href, title }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={title}
                  className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center font-cormorant text-[11px] text-gold no-underline hover:bg-gold/10 hover:border-gold/50 transition-all duration-300"
                >
                  {label}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Services */}
          <Reveal delay={0.1}>
            <h4 className="eyebrow mb-5">Services</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="font-cormorant text-[15px] text-cream/50 no-underline hover:text-gold transition-colors duration-300"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Navigate */}
          <Reveal delay={0.15}>
            <h4 className="eyebrow mb-5">Navigate</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/services' },
                { label: 'About', path: '/about' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact', path: '/contact' },
              ].map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="font-cormorant text-[15px] text-cream/50 no-underline hover:text-gold transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.2}>
            <h4 className="eyebrow mb-5">Contact</h4>
            <address className="not-italic font-cormorant text-[15px] text-cream/50 leading-relaxed mb-4">
              Ago Palace Way<br />
              Lagos, Nigeria
            </address>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-cormorant text-[15px] text-gold no-underline block mb-1 hover:text-gold-light transition-colors"
            >
              📱 09033070470
            </a>
            <a
              href={`mailto:ppbeautyhub@gmail.com`}
              className="font-cormorant text-[15px] text-cream/50 no-underline block hover:text-gold transition-colors mb-6"
            >
              ppbeautyhub@gmail.com
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !py-3 !px-7 !text-[12px]"
            >
              Book Now
            </a>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold/10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-cormorant text-[12px] text-cream/25 tracking-wide">
            © 2025 Polish &amp; Pamper Beauty Hub. All rights reserved.
          </p>
          <p className="font-cormorant text-[12px] text-cream/25 tracking-wide italic">
            Beauty. Confidence. You.
          </p>
        </div>
      </div>
    </footer>
  )
}
