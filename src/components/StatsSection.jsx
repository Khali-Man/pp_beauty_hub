import { useInView } from '../hooks/useInView'
import { STATS } from '../data/brand'

export default function StatsSection() {
  const [ref, inView] = useInView(0.2)

  return (
    <section
      className="py-20 px-8"
      style={{ background: 'linear-gradient(135deg, #c49b78 0%, #a07855 100%)' }}
    >
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center"
      >
        {STATS.map(({ num, label }, i) => (
          <div
            key={label}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(32px)',
              transition: `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`,
            }}
          >
            <div className="font-playfair font-bold text-white leading-none mb-2"
              style={{ fontSize: 'clamp(38px, 5vw, 56px)' }}>
              {num}
            </div>
            <div className="font-cormorant text-[12px] tracking-[2.5px] text-white/70 uppercase">
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
