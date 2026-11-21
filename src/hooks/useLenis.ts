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
    // Check if the primary input is touch
    const isTouchOnly = window.matchMedia('(pointer: coarse) and (hover: none)').matches

    // On touch-only mobile devices, keep native momentum scrolling pristine
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !isTouchOnly,
      syncTouch: false,
    })

    lenisRef.current = lenis
    globalLenis = lenis

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      scrollY.set(scroll)
    })

    const handleNativeScroll = () => {
      scrollY.set(window.scrollY)
    }
    window.addEventListener('scroll', handleNativeScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleNativeScroll)
      lenis.destroy()
      globalLenis = null
    }
  }, [scrollY])

  return scrollY
}
