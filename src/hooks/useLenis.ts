import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

let globalLenis: Lenis | null = null

export function getLenis(): Lenis | null {
  return globalLenis
}

/**
 * Owns one Lenis instance for the mounted controller.
 * Pass enabled=false on pages that implement their own scroll interaction.
 */
export function useLenis(enabled = true) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!enabled) return

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      autoResize: true,
    })

    lenisRef.current = lenis
    globalLenis = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }

    rafId = window.requestAnimationFrame(raf)

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.stop()
      } else {
        lenis.start()
      }
    }

    mediaQuery.addEventListener?.('change', handleMotionPreferenceChange)

    return () => {
      mediaQuery.removeEventListener?.('change', handleMotionPreferenceChange)
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
      if (globalLenis === lenis) globalLenis = null
    }
  }, [enabled])

  return lenisRef
}
