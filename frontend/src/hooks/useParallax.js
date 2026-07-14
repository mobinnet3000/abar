import { useEffect, useRef } from 'react'

export default function useParallax(speed = 0.5) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handle = () => {
      const rect = el.getBoundingClientRect()
      const scrolled = window.innerHeight - rect.top
      if (scrolled > 0 && rect.top < window.innerHeight) {
        const offset = (scrolled - window.innerHeight) * speed
        el.style.transform = `translateY(${offset * 0.1}px)`
      }
    }
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [speed])

  return ref
}
