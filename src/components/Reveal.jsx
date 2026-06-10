import { useInView } from '../hooks/useInView'

export default function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up', // 'up' | 'left' | 'right' | 'none'
  distance = 40,
}) {
  const [ref, inView] = useInView()

  const getTransform = () => {
    if (!inView) {
      if (direction === 'up') return `translateY(${distance}px)`
      if (direction === 'left') return `translateX(-${distance}px)`
      if (direction === 'right') return `translateX(${distance}px)`
    }
    return 'none'
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}
