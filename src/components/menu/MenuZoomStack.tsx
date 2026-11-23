import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import gsap from 'gsap'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'

// Deterministic ambient star field for each slide's opaque background
const SLIDE_STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: ((i * 37) + 11) % 96,
  y: ((i * 29) + 7) % 94,
  size: (i % 3) + 1.2,
  opacity: 0.28 + ((i % 4) * 0.15),
  duration: 2.2 + (i % 3) * 0.8,
}))

export default function MenuZoomStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const slidesRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeSlide, setActiveSlide] = useState(0)
  const activeSlideRef = useRef(0)
  const isAnimatingRef = useRef(false)

  // Keep ref in sync with state for event listeners
  activeSlideRef.current = activeSlide

  // Core Slide Transition Function (Smooth Zoom-Stack Transition)
  const goToSlide = useCallback((targetIndex: number, direction?: number) => {
    if (isAnimatingRef.current) return
    if (targetIndex < 0 || targetIndex >= MENU_CATEGORIES.length) return
    if (targetIndex === activeSlideRef.current) return

    isAnimatingRef.current = true
    const currentIndex = activeSlideRef.current
    const dir = direction !== undefined ? direction : targetIndex > currentIndex ? 1 : -1

    const currentSlide = slidesRef.current[currentIndex]
    const nextSlide = slidesRef.current[targetIndex]

    if (!currentSlide || !nextSlide) {
      isAnimatingRef.current = false
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveSlide(targetIndex)
        activeSlideRef.current = targetIndex
        isAnimatingRef.current = false
      },
    })

    if (dir > 0) {
      // Forward transition: Outgoing shrinks & fades slightly; Incoming moves in from bottom
      gsap.set(nextSlide, {
        yPercent: 100,
        scale: 1.05,
        opacity: 1,
        zIndex: 30,
        borderRadius: '24px',
      })
      gsap.set(currentSlide, {
        zIndex: 20,
      })

      // Outgoing slide zooms backward
      tl.to(
        currentSlide,
        {
          scale: 0.85,
          yPercent: -4,
          opacity: 0,
          borderRadius: '28px',
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0
      )

      // Incoming slide enters and settles
      tl.to(
        nextSlide,
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          borderRadius: '0px',
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0
      )
    } else {
      // Backward transition: Outgoing moves down; Incoming unzooms from back
      gsap.set(currentSlide, {
        zIndex: 30,
      })
      gsap.set(nextSlide, {
        yPercent: -4,
        scale: 0.85,
        opacity: 0,
        zIndex: 20,
        borderRadius: '28px',
      })

      tl.to(
        currentSlide,
        {
          yPercent: 100,
          scale: 1.05,
          borderRadius: '24px',
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0
      )

      tl.to(
        nextSlide,
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          borderRadius: '0px',
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0
      )
    }
  }, [])

  useEffect(() => {
    // Initial stacking setup
    slidesRef.current.forEach((slide, i) => {
      if (!slide) return
      if (i === 0) {
        gsap.set(slide, { yPercent: 0, scale: 1, opacity: 1, zIndex: 20, borderRadius: '0px' })
      } else {
        gsap.set(slide, { yPercent: 100, scale: 1.05, opacity: 0, zIndex: 10, borderRadius: '24px' })
      }
    })

    const container = containerRef.current
    if (!container) return

    // 1. Mouse Wheel / Trackpad Discrete Scroll Listener
    let wheelDebounceTimeout: number | null = null
    const handleWheel = (e: WheelEvent) => {
      // If currently animating, block extra ticks from the same continuous scroll gesture
      if (isAnimatingRef.current) {
        e.preventDefault()
        return
      }

      const threshold = 18
      if (e.deltaY > threshold) {
        // User scrolled DOWN
        if (activeSlideRef.current < MENU_CATEGORIES.length - 1) {
          e.preventDefault()
          goToSlide(activeSlideRef.current + 1, 1)
        }
        // At the last slide, don't preventDefault so user scrolls down to footer naturally
      } else if (e.deltaY < -threshold) {
        // User scrolled UP
        if (activeSlideRef.current > 0) {
          e.preventDefault()
          goToSlide(activeSlideRef.current - 1, -1)
        }
        // At the first slide, don't preventDefault so user scrolls up to header naturally
      }
    }

    // 2. Mobile Touch Swipe Discrete Gestures
    let touchStartY = 0
    let isTouching = false

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
      isTouching = true
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouching || isAnimatingRef.current) return
      const deltaY = e.touches[0].clientY - touchStartY

      if (deltaY < -32 && activeSlideRef.current < MENU_CATEGORIES.length - 1) {
        // Swipe UP -> Go to next slide
        if (e.cancelable) e.preventDefault()
        isTouching = false
        goToSlide(activeSlideRef.current + 1, 1)
      } else if (deltaY > 32 && activeSlideRef.current > 0) {
        // Swipe DOWN -> Go to previous slide
        if (e.cancelable) e.preventDefault()
        isTouching = false
        goToSlide(activeSlideRef.current - 1, -1)
      }
    }

    const handleTouchEnd = () => {
      isTouching = false
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
      if (wheelDebounceTimeout) clearTimeout(wheelDebounceTimeout)
    }
  }, [goToSlide])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[calc(100svh-140px)] sm:h-[calc(100vh-100px)] min-h-[520px] sm:min-h-[640px] overflow-hidden select-none"
    >
      {/* 5 Distinct Full-Screen Category Slides */}
      {MENU_CATEGORIES.map((cat, idx) => (
        <div
          key={cat.id}
          ref={(el) => {
            slidesRef.current[idx] = el
          }}
          className="menu-zoom-slide absolute inset-0 w-full h-full bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] flex flex-col items-center justify-start pt-2 sm:pt-4 sm:justify-center px-4 sm:px-6 lg:px-8 text-center overflow-hidden shadow-2xl"
        >
          {/* Opaque Ambient Stars & Cosmic Aurora (Guarantees 100% background opacity so NO text piles up) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-blue-400/12 via-pink-400/10 to-amber-300/12 dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
            
            {SLIDE_STARS.map((star) => (
              <div
                key={star.id}
                className="absolute rounded-full bg-white dark:bg-amber-100 shadow-[0_0_6px_rgba(255,255,255,0.7)] animate-pulse"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animationDuration: `${star.duration}s`,
                }}
              />
            ))}
          </div>

          {/* Slide Content Stack (Compact on mobile to eliminate top void, balanced on desktop) */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center justify-center space-y-2 sm:space-y-4">
            
            {/* Category Badge & Starting Price Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 shadow-xs text-[11px] sm:text-xs font-bold">
              <span className="text-[#015de4] dark:text-[#3b82f6] uppercase tracking-wider">
                {cat.badge}
              </span>
              <span className="text-slate-300 dark:text-neutral-600">•</span>
              <span className="text-[#604E4B] dark:text-slate-300">
                Starting from {cat.startingPrice}
              </span>
            </div>

            {/* Central Dessert Image (No bounding box, clean radial ground shadow) */}
            <div className="relative group cursor-pointer my-1 sm:my-2">
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-8 rounded-full bg-black/25 dark:bg-black/50 blur-lg pointer-events-none" />

              <div className="w-36 h-36 sm:w-60 sm:h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 flex items-center justify-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.2)] group-hover:scale-106 transition-transform duration-500 ease-out">
                <img
                  src={cat.coverImage}
                  alt={cat.title}
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                  }}
                />
              </div>
            </div>

            {/* Category Title & Description */}
            <div className="space-y-1 sm:space-y-2 max-w-lg mx-auto">
              <h2
                className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {cat.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed line-clamp-2 sm:line-clamp-none">
                {cat.description}
              </p>
            </div>

            {/* Direct CTA Button */}
            <div className="pt-1 sm:pt-2">
              <Link
                to={`/menu/${cat.slug}/`}
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 transition-all touch-manipulation"
              >
                <Sparkles size={15} className="text-amber-300" />
                <span>Explore All {cat.title}</span>
                <ArrowRight size={15} />
              </Link>
            </div>

          </div>
        </div>
      ))}

      {/* Floating Interactive Controls (Indicator Dots & Arrows) */}
      <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2">
        <button
          onClick={() => goToSlide(activeSlide - 1, -1)}
          disabled={activeSlide === 0}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-neutral-800/90 text-[#015de4] dark:text-[#3b82f6] border border-blue-200/60 dark:border-neutral-700 flex items-center justify-center shadow-xs active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          aria-label="Previous category"
        >
          <ChevronUp size={16} />
        </button>

        {/* 5 Pagination Dots */}
        <div className="flex flex-col gap-1.5 py-1">
          {MENU_CATEGORIES.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => goToSlide(dotIdx)}
              className={`w-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === dotIdx
                  ? 'h-6 bg-[#015de4] shadow-xs'
                  : 'h-2 bg-slate-300 dark:bg-neutral-700 hover:bg-blue-300'
              }`}
              aria-label={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => goToSlide(activeSlide + 1, 1)}
          disabled={activeSlide === MENU_CATEGORIES.length - 1}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-neutral-800/90 text-[#015de4] dark:text-[#3b82f6] border border-blue-200/60 dark:border-neutral-700 flex items-center justify-center shadow-xs active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          aria-label="Next category"
        >
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Bottom Counter Pill */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <div className="px-3 py-0.5 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-100/60 dark:border-neutral-800 text-[10px] font-bold text-[#604E4B] dark:text-slate-400 uppercase tracking-widest shadow-2xs">
          0{activeSlide + 1} / 0{MENU_CATEGORIES.length} • {MENU_CATEGORIES[activeSlide].title}
        </div>
      </div>
    </div>
  )
}
