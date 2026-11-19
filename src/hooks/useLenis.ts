import { useEffect, useRef } from 'react'
import { useMotionValue } from 'framer-motion'
import Lenis from 'lenis'

let globalLenis: Lenis | null = null

export function getLenis(): Lenis | null {
  return globalLenis
}

export function useLenis() {
  const scrollY = useMotionValue(0)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    globalLenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const rafId = requestAnimationFrame(raf)

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      scrollY.set(scroll)
    })

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      globalLenis = null
    }
  }, [scrollY])

  return scrollY
}
