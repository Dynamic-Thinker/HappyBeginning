import { useEffect, useRef } from 'react'
import { Mascot } from './page-mascot'

export default function MascotWidget() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let ticking = false

    const updatePosition = () => {
      if (!containerRef.current) return
      const footer = document.getElementById('site-footer')
      const defaultBottom = window.innerWidth >= 640 ? 24 : 80
      const margin = 20 // 20px breathing room above the top of the footer

      if (!footer) {
        containerRef.current.style.bottom = `${defaultBottom}px`
        return
      }

      const footerRect = footer.getBoundingClientRect()
      const viewportHeight = window.innerHeight

      // If the top edge of the footer has entered the viewport (or scrolled past it)
      if (footerRect.top < viewportHeight) {
        const overlap = viewportHeight - footerRect.top
        const computedBottom = Math.max(defaultBottom, overlap + margin)
        containerRef.current.style.bottom = `${computedBottom}px`
      } else {
        containerRef.current.style.bottom = `${defaultBottom}px`
      }
    }

    const handleScrollOrResize = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updatePosition()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScrollOrResize, { passive: true })
    window.addEventListener('resize', handleScrollOrResize, { passive: true })
    // Initial calculation
    updatePosition()

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="hidden md:block fixed right-4 sm:right-6 z-30 pointer-events-auto will-change-[bottom]"
      style={{ bottom: '24px' }}
    >
      <Mascot
        directions="/mascots/chef-directions.webp"
        reactions="/mascots/chef-reactions.webp"
        size={140}
        label="Happy Beginning chef mascot"
      />
    </div>
  )
}
