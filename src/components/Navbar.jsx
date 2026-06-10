import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WA_LINK } from '../data/brand'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(8,6,4,0.93)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,155,120,0.12)' : 'none',
          padding: scrolled ? '14px 32px' : '24px 32px',
        }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start gap-0 no-underline group">
            <span className="font-playfair text-[30px] font-bold text-gold leading-none tracking-tight group-hover:opacity-80 transition-opacity">PP</span>
            <span className="font-cormorant text-[9px] tracking-[4px] text-cream/70 uppercase">Beauty Hub</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`nav-link ${location.pathname === path ? 'active' : ''}`}
              >
                {label}
              </Link>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !py-2.5 !px-6 !text-[12px]"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2 z-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-[1.5px] bg-gold transition-all duration-300 origin-left"
              style={{ transform: menuOpen ? 'rotate(45deg) translate(1px, -1px)' : 'none' }}
            />
            <span
              className="block w-6 h-[1.5px] bg-gold transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'none' }}
            />
            <span
              className="block w-6 h-[1.5px] bg-gold transition-all duration-300 origin-left"
              style={{ transform: menuOpen ? 'rotate(-45deg) translate(1px, 1px)' : 'none' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-500"
        style={{
          background: 'rgba(5,3,2,0.98)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
        }}
      >
        <div
          className="flex flex-col justify-center h-full px-10"
          style={{
            transform: menuOpen ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'transform 0.4s ease',
          }}
        >
          {NAV_LINKS.map(({ label, path }, i) => (
            <Link
              key={path}
              to={path}
              className="font-playfair text-[36px] font-bold text-cream/80 hover:text-gold transition-colors duration-300 py-4 border-b border-gold/10 no-underline"
              style={{
                transitionDelay: menuOpen ? `${i * 0.06}s` : '0s',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'none' : 'translateY(20px)',
                transition: `color 0.3s, opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`,
              }}
            >
              {label}
            </Link>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-10 text-center"
            style={{
              opacity: menuOpen ? 1 : 0,
              transition: `opacity 0.5s ease ${NAV_LINKS.length * 0.06}s`,
            }}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </>
  )
}
