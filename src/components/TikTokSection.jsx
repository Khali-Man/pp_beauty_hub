import Reveal from './Reveal'
import { useInView } from '../hooks/useInView'
import { TIKTOK_POSTS, TIKTOK_LINK } from '../data/brand'

function TikTokCard({ post, index }) {
  const [ref, inView] = useInView(0.08)

  return (
    <a
      ref={ref}
      href={TIKTOK_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-lg overflow-hidden relative border border-gold/10 no-underline group"
      style={{
        aspectRatio: '9/16',
        background: '#1a1210',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`,
      }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-80"
        style={{
          background: 'linear-gradient(135deg, rgba(196,155,120,0.07) 0%, rgba(80,35,15,0.18) 100%)',
        }}
      />

      {/* Play button */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{
            background: 'rgba(196,155,120,0.18)',
            border: '1px solid rgba(196,155,120,0.3)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span className="text-gold text-[15px] ml-1">▶</span>
        </div>
      </div>

      {/* Tag badge */}
      <div className="absolute top-3 left-3">
        <span
          className="font-cormorant text-[9px] tracking-[1.5px] uppercase text-white px-2.5 py-1 rounded-full"
          style={{ background: '#c49b78' }}
        >
          {post.tag}
        </span>
      </div>

      {/* Bottom info */}
      <div
        className="absolute bottom-0 left-0 right-0 px-3 pb-4 pt-10"
        style={{ background: 'linear-gradient(to top, rgba(5,3,2,0.97), transparent)' }}
      >
        <p className="font-cormorant text-[11px] text-cream/80 leading-snug mb-1.5">{post.caption}</p>
        <p className="font-cormorant text-[11px] text-gold tracking-wide">▶ {post.views} views</p>
      </div>
    </a>
  )
}

export default function TikTokSection() {
  return (
    <section className="py-24 px-8" style={{ background: '#080604' }}>
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <Reveal className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <p className="eyebrow">Social</p>
            <h2
              className="section-headline"
              style={{ fontSize: 'clamp(32px, 4.5vw, 54px)' }}
            >
              We're Viral on <em>TikTok</em>
            </h2>
          </div>
          <a
            href={TIKTOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 no-underline px-6 py-3 rounded-full transition-all duration-300 hover:border-gold/40"
            style={{
              background: 'rgba(196,155,120,0.08)',
              border: '1px solid rgba(196,155,120,0.18)',
            }}
          >
            <span className="text-gold text-lg">♪</span>
            <span className="font-cormorant text-[13px] tracking-[2px] text-gold uppercase">@pp_beautyhub</span>
          </a>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {TIKTOK_POSTS.map((post, i) => (
            <TikTokCard key={i} post={post} index={i} />
          ))}
        </div>

        {/* Footer */}
        <Reveal delay={0.3} className="text-center mt-12">
          <p className="font-cormorant text-[16px] text-cream/40 mb-5">
            1,496 followers · 88.6K likes · Growing every day
          </p>
          <a
            href={TIKTOK_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Follow Us on TikTok
          </a>
        </Reveal>
      </div>
    </section>
  )
}
