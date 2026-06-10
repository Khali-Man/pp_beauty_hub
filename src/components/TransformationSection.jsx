import Reveal from './Reveal'
import { useInView } from '../hooks/useInView'
import lashTreatment from '../assets/lashTreatment.jpg'
import bracesBlue from '../assets/bracesBlue.jpg'
import bracesPink from '../assets/bracesPink.jpg'

const PANELS = [
  {
    img: lashTreatment,
    title: 'Wispy Lash',
    subtitle: 'Perfection.',
    tag: 'Light. Fluffy. Effortless.',
    ratio: '2/3',
  },
  {
    img: bracesBlue,
    title: 'Confident',
    subtitle: 'Smiles.',
    tag: 'Fashion Braces — your colour',
    ratio: '3/4',
  },
  {
    img: bracesPink,
    title: 'Style That',
    subtitle: 'Smiles Back.',
    tag: 'Pink. Bold. Unforgettable.',
    ratio: '3/4',
  },
]

function Panel({ panel, index }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className="relative rounded-sm overflow-hidden"
      style={{
        aspectRatio: panel.ratio,
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : `translateX(${index % 2 === 0 ? -40 : 40}px)`,
        transition: `opacity 0.9s ease ${index * 0.15}s, transform 0.9s ease ${index * 0.15}s`,
      }}
    >
      <img
        src={panel.img}
        alt={panel.title}
        className="w-full h-full object-cover"
        style={{ filter: 'brightness(0.55)' }}
        loading="lazy"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(5,3,2,0.92) 0%, transparent 55%)' }}
      />
      <div className="absolute bottom-7 left-6 right-6">
        <p className="font-cormorant text-[10px] tracking-[3px] text-gold uppercase mb-2">{panel.tag}</p>
        <h3 className="font-playfair text-[26px] font-bold text-cream leading-tight">{panel.title}</h3>
        <h3 className="font-playfair text-[26px] font-normal text-gold italic leading-tight">{panel.subtitle}</h3>
      </div>
    </div>
  )
}

export default function TransformationSection() {
  return (
    <section className="py-24 px-8" style={{ background: '#050302' }}>
      <div className="max-w-[1200px] mx-auto">
        <Reveal className="mb-16">
          <p className="eyebrow">Real Results</p>
          <h2
            className="section-headline max-w-[600px]"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            The PP <em>Transformation</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PANELS.map((panel, i) => (
            <Panel key={panel.title} panel={panel} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
