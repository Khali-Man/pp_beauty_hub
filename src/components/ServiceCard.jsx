import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { WA_LINK } from '../data/brand'

export default function ServiceCard({ service, index = 0 }) {
  const [ref, inView] = useInView()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-sm overflow-hidden cursor-pointer border border-gold/10"
      style={{
        aspectRatio: '3/4',
        background: '#0d0a08',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(50px)',
        transition: `opacity 0.7s ease ${index * 0.08}s, transform 0.7s ease ${index * 0.08}s`,
      }}
    >
      {/* Image */}
      <img
        src={service.img}
        alt={service.name}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transition: 'transform 0.7s ease, filter 0.5s ease',
          transform: hovered ? 'scale(1.08)' : 'scale(1.02)',
          filter: hovered ? 'brightness(0.5)' : 'brightness(0.38)',
        }}
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(5,3,2,0.97) 0%, rgba(5,3,2,0.55) 45%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div
        className="absolute bottom-0 left-0 right-0 p-7"
        style={{
          transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
          transition: 'transform 0.4s ease',
        }}
      >
        {/* Detail tag */}
        <p
          className="font-cormorant text-[10px] tracking-[3px] uppercase mb-2"
          style={{ color: service.accent }}
        >
          {service.detail}
        </p>

        {/* Name */}
        <h3 className="font-playfair text-[22px] font-bold text-cream leading-tight mb-1">
          {service.name}
        </h3>

        {/* Tagline */}
        <p
          className="font-cormorant text-[15px] italic mb-3"
          style={{ color: service.accent }}
        >
          {service.tagline}
        </p>

        {/* Desc — revealed on hover */}
        <p
          className="font-cormorant text-[13px] text-cream/60 leading-relaxed overflow-hidden"
          style={{
            maxHeight: hovered ? '80px' : '0',
            transition: 'max-height 0.4s ease',
          }}
        >
          {service.desc}
        </p>

        {/* CTA */}
        <div
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.35s ease 0.1s, transform 0.35s ease 0.1s',
            marginTop: hovered ? '16px' : '0',
          }}
        >
          <a
            href={`${WA_LINK}?text=${encodeURIComponent(`Hi! I'd like to book ${service.name} at PP Beauty Hub.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-cormorant text-[11px] tracking-[2.5px] uppercase no-underline px-5 py-2 rounded-sm border transition-colors duration-300 hover:bg-gold/10"
            style={{ color: service.accent, borderColor: `${service.accent}60` }}
            onClick={(e) => e.stopPropagation()}
          >
            Book This Service →
          </a>
        </div>
      </div>

      {/* Duration badge */}
      <div className="absolute top-5 right-5">
        <span
          className="font-cormorant text-[10px] tracking-[2px] uppercase px-3 py-1 rounded-full"
          style={{
            background: 'rgba(5,3,2,0.7)',
            border: `1px solid ${service.accent}40`,
            color: service.accent,
            backdropFilter: 'blur(8px)',
          }}
        >
          {service.duration}
        </span>
      </div>
    </div>
  )
}
