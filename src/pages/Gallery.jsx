import { useState } from 'react'
import Reveal from '../components/Reveal'
import { useInView } from '../hooks/useInView'
import BookingCTA from '../components/BookingCTA'
import { IMAGES } from '../data/brand'

// New gallery-specific images
import galleryBracesBlueMan   from '../assets/gallery_braces_blue_man.jpg'
import galleryWhiteningReal   from '../assets/gallery_whitening_real.jpg'
import galleryBracesMulti     from '../assets/gallery_braces_multicolor.jpg'
import galleryWaxingUnderarm  from '../assets/gallery_waxing_underarm.jpg'
import galleryWaxingHoney     from '../assets/gallery_waxing_leg_honey.jpg'
import galleryWaxingPink      from '../assets/gallery_waxing_leg_pink.jpg'
import galleryBracesBlueNose  from '../assets/gallery_braces_blue_nose.jpg'
import galleryWhiteningClose  from '../assets/gallery_whitening_close.jpg'
import galleryBracesPinkNose  from '../assets/gallery_braces_pink_nose.jpg'
import galleryBracesSilver    from '../assets/gallery_braces_silver.jpg'

const ALL_ITEMS = [
  // ── LASHES ────────────────────────────────────────────────
  {
    img: IMAGES.lashLuxury,
    title: 'Luxury Volume Lashes',
    tag: 'Lashes',
    desc: 'Full glam volume set',
    gender: 'Female',
  },
  {
    img: IMAGES.lashTreatment,
    title: 'Wispy Lash Treatment',
    tag: 'Lashes',
    desc: 'Light and natural look',
    gender: 'Female',
  },
  {
    img: IMAGES.lashesTray,
    title: 'Ready-to-Wear Lashes',
    tag: 'Lashes',
    desc: 'Lightweight and reusable',
    gender: 'Female',
  },

  // ── BRACES ────────────────────────────────────────────────
  {
    img: IMAGES.bracesPink,
    title: 'Pink Fashion Braces',
    tag: 'Braces',
    desc: 'Bold, feminine and confident',
    gender: 'Female',
  },
  {
    img: IMAGES.bracesBlue,
    title: 'Blue Wire Braces',
    tag: 'Braces',
    desc: 'Cool tone, edgy finish',
    gender: 'Female',
  },
  {
    img: IMAGES.bracesBlack,
    title: 'Black Chain Braces',
    tag: 'Braces',
    desc: 'Dark, bold, unforgettable',
    gender: 'Female',
  },
  {
    img: galleryBracesBlueMan,
    title: 'Blue Braces for Him',
    tag: 'Braces',
    desc: 'Fashion braces for men too',
    gender: 'Male',
  },
  {
    img: galleryBracesMulti,
    title: 'Multi-Colour Braces',
    tag: 'Braces',
    desc: 'Every colour, one smile',
    gender: 'Female',
  },
  {
    img: galleryBracesBlueNose,
    title: 'Blue Braces + Nose Stud',
    tag: 'Braces',
    desc: 'Double the confidence',
    gender: 'Female',
  },
  {
    img: galleryBracesPinkNose,
    title: 'Pink Braces + Nose Stud',
    tag: 'Braces',
    desc: 'Glam meets edge',
    gender: 'Female',
  },
  {
    img: galleryBracesSilver,
    title: 'Silver Chain Braces',
    tag: 'Braces',
    desc: 'Clean, sleek, statement',
    gender: 'Female',
  },

  // ── WHITENING ─────────────────────────────────────────────
  {
    img: IMAGES.whitening,
    title: 'LED Teeth Whitening',
    tag: 'Whitening',
    desc: 'Professional same-day results',
    gender: 'Female',
  },
  {
    img: galleryWhiteningReal,
    title: 'PP Studio Whitening',
    tag: 'Whitening',
    desc: 'Real results, real confidence',
    gender: 'Male',
  },
  {
    img: galleryWhiteningClose,
    title: 'Whitening Treatment',
    tag: 'Whitening',
    desc: 'Brighter smile, boosted confidence',
    gender: 'Female',
  },

  // ── WAXING ────────────────────────────────────────────────
  {
    img: IMAGES.waxing,
    title: 'Leg Waxing',
    tag: 'Waxing',
    desc: 'Silky smooth, weeks of results',
    gender: 'Female',
  },
  {
    img: galleryWaxingHoney,
    title: 'Honey Wax Treatment',
    tag: 'Waxing',
    desc: 'Gentle wax for sensitive skin',
    gender: 'Female',
  },
  {
    img: galleryWaxingPink,
    title: 'Full Leg Waxing',
    tag: 'Waxing',
    desc: 'Smooth from top to toe',
    gender: 'Female',
  },
  {
    img: galleryWaxingUnderarm,
    title: 'Underarm Waxing',
    tag: 'Waxing',
    desc: 'Clean, smooth underarms',
    gender: 'Female',
  },

  // ── PIERCING ──────────────────────────────────────────────
  {
    img: IMAGES.piercing,
    title: 'Belly Piercing',
    tag: 'Piercing',
    desc: 'Premium jewellery, safe technique',
    gender: 'Female',
  },
  {
    img: galleryBracesBlueNose,
    title: 'Nose Stud Piercing',
    tag: 'Piercing',
    desc: 'Subtle gold stud, big impact',
    gender: 'Female',
  },
  {
    img: galleryBracesPinkNose,
    title: 'Gold Nose Stud',
    tag: 'Piercing',
    desc: 'Delicate and elegant',
    gender: 'Female',
  },

  // ── SCALP ─────────────────────────────────────────────────
  {
    img: IMAGES.scalp,
    title: 'Deep Scalp Treatment',
    tag: 'Scalp',
    desc: 'Steam cleanse and polish',
    gender: 'Female',
  },
  {
    img: IMAGES.lashTreatment,
    title: 'Scalp Detox Session',
    tag: 'Scalp',
    desc: 'Remove buildup, restore balance',
    gender: 'Female',
  },
]

const TAGS = ['All', 'Lashes', 'Braces', 'Whitening', 'Waxing', 'Piercing', 'Scalp']
const GENDERS = ['Everyone', 'Female', 'Male']

function GalleryItem({ item, index }) {
  const [ref, inView] = useInView(0.08)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      className="relative rounded-sm overflow-hidden cursor-pointer group"
      style={{
        aspectRatio: '3/4',
        opacity: inView ? 1 : 0,
        transform: inView ? 'scale(1)' : 'scale(0.95)',
        transition: `opacity 0.6s ease ${(index % 6) * 0.07}s, transform 0.6s ease ${(index % 6) * 0.07}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.img}
        alt={item.title}
        className="w-full h-full object-cover"
        style={{
          transition: 'transform 0.6s ease, filter 0.4s ease',
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          filter: hovered ? 'brightness(0.45)' : 'brightness(0.72)',
        }}
        loading="lazy"
      />

      {/* Gradient */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(5,3,2,0.92) 0%, transparent 55%)' }}
      />

      {/* Tag + gender badges */}
      <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
        <span
          className="font-cormorant text-[9px] tracking-[1.5px] uppercase text-white px-2.5 py-1 rounded-full"
          style={{ background: '#c49b78' }}
        >
          {item.tag}
        </span>
        {item.gender === 'Male' && (
          <span
            className="font-cormorant text-[9px] tracking-[1.5px] uppercase text-white px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(100,140,180,0.85)' }}
          >
            Him
          </span>
        )}
      </div>

      {/* Content */}
      <div className="absolute bottom-5 left-5 right-5">
        <h3 className="font-playfair text-[16px] font-semibold text-cream leading-tight mb-1">
          {item.title}
        </h3>
        <p
          className="font-cormorant text-[12px] text-cream/50 overflow-hidden transition-all duration-300"
          style={{ maxHeight: hovered ? 30 : 0 }}
        >
          {item.desc}
        </p>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [activeTag, setActiveTag] = useState('All')
  const [activeGender, setActiveGender] = useState('Everyone')

  const filtered = ALL_ITEMS.filter((item) => {
    const tagMatch = activeTag === 'All' || item.tag === activeTag
    const genderMatch = activeGender === 'Everyone' || item.gender === activeGender
    return tagMatch && genderMatch
  })

  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-14 px-8"
        style={{ background: 'linear-gradient(180deg, #050302 0%, #080604 100%)' }}
      >
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <p className="eyebrow">Our Work</p>
            <h1
              className="section-headline mb-4"
              style={{ fontSize: 'clamp(44px, 6.5vw, 78px)' }}
            >
              The <em>Gallery</em>
            </h1>
            <p className="font-cormorant text-cream/45 mb-10" style={{ fontSize: 17 }}>
              Real results. Real transformations. Beauty is for everyone.
            </p>

            {/* Service filter */}
            <div className="flex gap-2.5 flex-wrap mb-4">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className="font-cormorant text-[12px] tracking-[2px] uppercase px-5 py-2 rounded-full border cursor-pointer transition-all duration-300"
                  style={{
                    background: activeTag === tag ? 'linear-gradient(135deg, #c49b78, #a07855)' : 'transparent',
                    borderColor: 'rgba(196,155,120,0.3)',
                    color: activeTag === tag ? '#fff' : '#c49b78',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Gender filter */}
            <div className="flex gap-2.5 flex-wrap">
              {GENDERS.map((g) => (
                <button
                  key={g}
                  onClick={() => setActiveGender(g)}
                  className="font-cormorant text-[11px] tracking-[2px] uppercase px-4 py-1.5 rounded-full border cursor-pointer transition-all duration-300"
                  style={{
                    background: activeGender === g ? 'rgba(196,155,120,0.15)' : 'transparent',
                    borderColor: activeGender === g ? 'rgba(196,155,120,0.5)' : 'rgba(196,155,120,0.15)',
                    color: activeGender === g ? '#c49b78' : 'rgba(196,155,120,0.4)',
                  }}
                >
                  {g === 'Everyone' ? 'All Clients' : `For ${g}`}
                </button>
              ))}
            </div>

            {/* Result count */}
            <p className="font-cormorant text-cream/25 text-[13px] tracking-wide mt-5">
              Showing {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-24 px-8" style={{ background: '#080604' }}>
        <div className="max-w-[1200px] mx-auto">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {filtered.map((item, i) => (
                <GalleryItem key={`${item.title}-${i}`} item={item} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="font-cormorant text-cream/25 text-xl">No results for this filter combination.</p>
              <button
                onClick={() => { setActiveTag('All'); setActiveGender('Everyone') }}
                className="btn-ghost mt-6"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Mixed clientele banner */}
      <section className="py-16 px-8" style={{ background: '#050302' }}>
        <div className="max-w-[900px] mx-auto text-center">
          <Reveal>
            <p className="eyebrow">For Everyone</p>
            <h2
              className="section-headline mb-5"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
            >
              Beauty Has <em>No Gender.</em>
            </h2>
            <p className="font-cormorant text-cream/50 leading-relaxed"
              style={{ fontSize: 'clamp(15px, 1.8vw, 18px)' }}>
              At PP Beauty Hub, we welcome everyone. Whether you are here for fashion braces,
              teeth whitening, or a fresh piercing, our doors are open to all. Confidence
              looks good on everybody.
            </p>
          </Reveal>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
