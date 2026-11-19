import { useEffect, useRef } from 'react'

export function useSectionScroll() {
  const isScrollingRef = useRef(false)
  const lastWheelTimeRef = useRef(0)
  const accumulatedDeltaRef = useRef(0)

  useEffect(() => {
    // Array of section selectors to snap between
    const getSectionOffsets = () => {
      const selectors = [
        '#hero',
        '#menu-desserts',
        '#menu-shakes',
        '#menu-specials',
        '#featured',
        '#about',
        '#gallery',
        '#contact',
      ]
      const offsets: { id: string; top: number; bottom: number; height: number }[] = []

      for (const sel of selectors) {
        const el = document.querySelector(sel) as HTMLElement | null
        if (el) {
          const rect = el.getBoundingClientRect()
          const scrollY = window.scrollY
          const top = rect.top + scrollY
          const height = el.offsetHeight
          offsets.push({ id: sel, top, bottom: top + height, height })
        }
      }
      return offsets
    }

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now()
      const timeSinceLast = now - lastWheelTimeRef.current
      lastWheelTimeRef.current = now

      // Fast/continuous scroll or touchpad flick -> allow normal continuous smooth scroll
      if (timeSinceLast < 180) {
        accumulatedDeltaRef.current += Math.abs(e.deltaY)
        if (accumulatedDeltaRef.current > 350) {
          // Continuous long scroll: do not snap, let user glide freely
          return
        }
      } else {
        // Reset accumulator on new gesture
        accumulatedDeltaRef.current = Math.abs(e.deltaY)
      }

      // Check if this is a distinct single deliberate wheel gesture
      if (Math.abs(e.deltaY) < 30 || isScrollingRef.current) {
        return
      }

      const currentScrollY = window.scrollY
      const vh = window.innerHeight
      const sections = getSectionOffsets()

      // Find current active section
      const currentSec = sections.find(
        (s) => currentScrollY >= s.top - 80 && currentScrollY < s.bottom - 80
      )

      if (!currentSec) return

      // If the section is taller than screen and user is in the middle of it, let them scroll naturally
      const distFromSecTop = currentScrollY - currentSec.top
      const distFromSecBottom = currentSec.bottom - (currentScrollY + vh)

      if (e.deltaY > 0) {
        // Scrolling DOWN
        if (currentSec.height > vh * 1.15 && distFromSecBottom > 120) {
          // Still content inside this slide, scroll normally
          return
        }

        // Advance 1 slide
        const nextIndex = sections.findIndex((s) => s.id === currentSec.id) + 1
        if (nextIndex < sections.length) {
          e.preventDefault()
          isScrollingRef.current = true
          window.scrollTo({
            top: sections[nextIndex].top,
            behavior: 'smooth',
          })
          setTimeout(() => {
            isScrollingRef.current = false
          }, 800)
        }
      } else if (e.deltaY < 0) {
        // Scrolling UP
        if (currentSec.height > vh * 1.15 && distFromSecTop > 120) {
          // Still content above in this slide, scroll normally
          return
        }

        // Advance 1 slide up
        const prevIndex = sections.findIndex((s) => s.id === currentSec.id) - 1
        if (prevIndex >= 0) {
          e.preventDefault()
          isScrollingRef.current = true
          window.scrollTo({
            top: sections[prevIndex].top,
            behavior: 'smooth',
          })
          setTimeout(() => {
            isScrollingRef.current = false
          }, 800)
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [])
}
