import { useState, useRef, useEffect, useCallback } from 'react'
import HeroSlide0 from './HeroSlide0'
import BestsellerRevolvingSlide1 from './BestsellerRevolvingSlide1'
import BrandStorySlide2 from './BrandStorySlide2'
import RotatingStandSlide3 from './RotatingStandSlide3'

interface ZoomStackDeckProps {
  onSlide3ExitDown?: () => void
  onReturnToSlide3?: () => void
  isNormalScrollActive: boolean
}

export default function ZoomStackDeck({
  onSlide3ExitDown,
  isNormalScrollActive,
}: ZoomStackDeckProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const isTransitioningRef = useRef(false)
  const touchStartYRef = useRef(0)
  const touchStartTimeRef = useRef(0)

  // Internal scroll refs for slides that have scrollable content on small screens
  const slide0ContentRef = useRef<HTMLDivElement>(null)
  const slide2ContentRef = useRef<HTMLDivElement>(null)

  const goToSlide = useCallback((targetSlide: number) => {
    if (isTransitioningRef.current) return
    if (targetSlide < 0 || targetSlide > 3) return

    isTransitioningRef.current = true
    setActiveSlide(targetSlide)

    setTimeout(() => {
      isTransitioningRef.current = false
    }, 650)
  }, [])

  // Wheel gesture handler for smooth slide zoom stack
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (isNormalScrollActive) return
      if (isTransitioningRef.current) return

      const delta = e.deltaY
      if (Math.abs(delta) < 20) return

      // Slide 0 Check
      if (activeSlide === 0) {
        if (delta > 0) {
          const el = slide0ContentRef.current
          if (el) {
            const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 6
            if (isAtBottom) {
              e.preventDefault()
              goToSlide(1)
            }
          } else {
            e.preventDefault()
            goToSlide(1)
          }
        }
        return
      }

      // Slide 1 Check
      if (activeSlide === 1) {
        e.preventDefault()
        if (delta > 0) {
          goToSlide(2)
        } else {
          goToSlide(0)
        }
        return
      }

      // Slide 2 Check
      if (activeSlide === 2) {
        const el = slide2ContentRef.current
        if (delta > 0) {
          if (el) {
            const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 6
            if (isAtBottom) {
              e.preventDefault()
              goToSlide(3)
            }
          } else {
            e.preventDefault()
            goToSlide(3)
          }
        } else {
          if (el) {
            const isAtTop = el.scrollTop <= 6
            if (isAtTop) {
              e.preventDefault()
              goToSlide(1)
            }
          } else {
            e.preventDefault()
            goToSlide(1)
          }
        }
        return
      }

      // Slide 3 Check
      if (activeSlide === 3) {
        if (delta > 0) {
          // Slide 3 is the final slide of the interactive stack
          // Move down into normal page content
          e.preventDefault()
          if (onSlide3ExitDown) onSlide3ExitDown()
        } else {
          e.preventDefault()
          goToSlide(2)
        }
      }
    },
    [activeSlide, goToSlide, isNormalScrollActive, onSlide3ExitDown]
  )

  // Touch gesture handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isNormalScrollActive) return
    touchStartYRef.current = e.touches[0].clientY
    touchStartTimeRef.current = performance.now()
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isNormalScrollActive) return
    if (isTransitioningRef.current) return

    const touchEndY = e.changedTouches[0].clientY
    const deltaY = touchStartYRef.current - touchEndY
    const dt = performance.now() - touchStartTimeRef.current

    // Must be a clear vertical swipe (threshold 45px within 500ms)
    if (Math.abs(deltaY) < 45 || dt > 600) return

    if (activeSlide === 0) {
      if (deltaY > 0) {
        const el = slide0ContentRef.current
        if (el) {
          const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 6
          if (isAtBottom) goToSlide(1)
        } else {
          goToSlide(1)
        }
      }
    } else if (activeSlide === 1) {
      if (deltaY > 0) {
        goToSlide(2)
      } else {
        goToSlide(0)
      }
    } else if (activeSlide === 2) {
      const el = slide2ContentRef.current
      if (deltaY > 0) {
        if (el) {
          const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 6
          if (isAtBottom) goToSlide(3)
        } else {
          goToSlide(3)
        }
      } else {
        if (el) {
          const isAtTop = el.scrollTop <= 6
          if (isAtTop) goToSlide(1)
        } else {
          goToSlide(1)
        }
      }
    } else if (activeSlide === 3) {
      if (deltaY > 0) {
        if (onSlide3ExitDown) onSlide3ExitDown()
      } else {
        goToSlide(2)
      }
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isNormalScrollActive) return
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (activeSlide < 3) {
          e.preventDefault()
          goToSlide(activeSlide + 1)
        } else if (activeSlide === 3 && onSlide3ExitDown) {
          e.preventDefault()
          onSlide3ExitDown()
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (activeSlide > 0) {
          e.preventDefault()
          goToSlide(activeSlide - 1)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeSlide, goToSlide, isNormalScrollActive, onSlide3ExitDown])

  // Attach non-passive wheel listener to container
  useEffect(() => {
    const node = document.getElementById('zoom-stack-container')
    if (!node) return
    node.addEventListener('wheel', handleWheel, { passive: false })
    return () => node.removeEventListener('wheel', handleWheel)
  }, [handleWheel])

  // Calculate slide styles for the Zoom-Stack Effect:
  // Slide goes up: scales down to 0.92, translates up -100%, dims
  // Slide is active: scales 1.0, translates 0%, opacity 1
  // Slide is upcoming: translates +100%, scale 0.96, opacity 0
  const getSlideStyle = (slideIndex: number): React.CSSProperties => {
    if (slideIndex === activeSlide) {
      return {
        transform: 'translate3d(0, 0, 0) scale(1)',
        opacity: 1,
        zIndex: 20,
        pointerEvents: 'auto',
        transition: 'transform 0.65s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s ease-out',
      }
    }
    if (slideIndex < activeSlide) {
      return {
        transform: 'translate3d(0, -100%, 0) scale(0.92)',
        opacity: 0,
        zIndex: 10,
        pointerEvents: 'none',
        transition: 'transform 0.65s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s ease-out',
      }
    }
    // slideIndex > activeSlide
    return {
      transform: 'translate3d(0, 100%, 0) scale(0.96)',
      opacity: 0,
      zIndex: 15,
      pointerEvents: 'none',
      transition: 'transform 0.65s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s ease-out',
    }
  }

  const SLIDE_LABELS = ['Hero', 'Bestsellers', 'Our Story', 'Menu Stand']

  return (
    <div
      id="zoom-stack-container"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[100svh] overflow-hidden"
    >
      {/* Slide 0: Main Hero Section */}
      <div className="absolute inset-0 w-full h-full will-change-transform" style={getSlideStyle(0)}>
        <HeroSlide0 isActive={activeSlide === 0} contentRef={slide0ContentRef} />
      </div>

      {/* Slide 1: 3D Revolving Bestseller Showcase */}
      <div className="absolute inset-0 w-full h-full will-change-transform" style={getSlideStyle(1)}>
        <BestsellerRevolvingSlide1 isActive={activeSlide === 1} />
      </div>

      {/* Slide 2: Brand Story / Founders Section */}
      <div className="absolute inset-0 w-full h-full will-change-transform" style={getSlideStyle(2)}>
        <BrandStorySlide2 isActive={activeSlide === 2} contentRef={slide2ContentRef} />
      </div>

      {/* Slide 3: 3D Rotating Eyewear Stand Categories */}
      <div className="absolute inset-0 w-full h-full will-change-transform" style={getSlideStyle(3)}>
        <RotatingStandSlide3 isActive={activeSlide === 3} />
      </div>

      {/* Sleek Frosted Glass Floating Navigation Indicator Dots */}
      <div className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3 p-2 rounded-full bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md border border-white/80 dark:border-neutral-800 shadow-lg">
        {[0, 1, 2, 3].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            className="group relative flex items-center justify-center p-1"
            aria-label={`Go to ${SLIDE_LABELS[idx]}`}
          >
            <span
              className={`rounded-full transition-all duration-300 ${
                activeSlide === idx
                  ? 'w-3 h-3 bg-[#015de4] shadow-md shadow-blue-500/50 scale-110'
                  : 'w-2 h-2 bg-slate-300 dark:bg-neutral-700 hover:bg-slate-400'
              }`}
            />
            {/* Tooltip on Hover */}
            <span className="absolute right-7 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md">
              {SLIDE_LABELS[idx]}
            </span>
          </button>
        ))}
      </div>

    </div>
  )
}
