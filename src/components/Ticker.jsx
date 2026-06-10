const ITEMS = [
  'Lash Extensions', 'Fashion Braces', 'Teeth Whitening',
  'Body Waxing', 'Piercing', 'Scalp Treatment',
  'Ago Palace Way · Lagos', 'Beauty. Confidence. You.',
]

export default function Ticker() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div className="bg-gold overflow-hidden py-3 border-y border-gold-dark/20">
      <div
        className="flex gap-16 whitespace-nowrap animate-ticker"
        style={{ width: 'max-content' }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-cormorant text-[11px] tracking-[3.5px] text-white/90 uppercase inline-flex items-center gap-16"
          >
            {item}
            <span className="text-white/30 text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
