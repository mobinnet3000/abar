import { useEffect } from 'react'

export default function useMouseGlow(containerRef) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const handle = (e) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      container.style.setProperty('--mx', `${x}px`)
      container.style.setProperty('--my', `${y}px`)
    }
    container.addEventListener('mousemove', handle)
    return () => container.removeEventListener('mousemove', handle)
  }, [containerRef])
}
