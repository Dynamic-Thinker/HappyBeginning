import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import Lenis from 'lenis'
import { DESSERT_ITEMS, SHAKE_ITEMS, SPECIAL_ITEMS } from '../data/menuData'
import { MenuItem } from './CategorySection'
import { getLenis } from '../hooks/useLenis'

const TOTAL_FRAMES = 118

interface CategoryData {
  id: string
  title: string
  subtitle: string
  items: MenuItem[]
}

const MENU_CATEGORIES: CategoryData[] = [
  {
    id: 'menu-desserts',
    title: 'Handcrafted Desserts',
    subtitle: 'Classic French custards, warm molten chocolate creations, and golden honeyed baklava.',
    items: DESSERT_ITEMS,
  },
  {
    id: 'menu-shakes',
    title: 'Artisan Milkshakes',
    subtitle: 'Velvety thickshakes churned with farm-fresh whole cream, organic berries, and gourmet confections.',
    items: SHAKE_ITEMS,
  },
  {
    id: 'menu-specials',
    title: 'Signature Specials',
    subtitle: 'Our chef’s most celebrated sweet creations, prepared to order with artisan passion.',
    items: SPECIAL_ITEMS,
  },
]

// 4-Slide Showcase Sequence:
// Slide 0: Home / Hero (Canvas 118-frame waffle assembly)
// Slide 1: Handcrafted Desserts (Menu Course 1)
// Slide 2: Artisan Milkshakes (Menu Course 2)
// Slide 3: Signature Specials (Menu Course 3)
const TOTAL_SLIDES = 4

export default function MenuStackSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [framesLoaded, setFramesLoaded] = useState(false)
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState(0)
  const [tappedCard, setTappedCard] = useState<string | null>(null)
  const [swipeHintDismissed, setSwipeHintDismissed] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const isAnimationDoneRef = useRef(false)

  const slideWrapperRefs = useRef<(HTMLDivElement | null)[]>([])
  const slideContentRefs = useRef<(HTMLDivElement | null)[]>([])
  const rowRefs = useRef<(HTMLDivElement | null)[]>([])
  const slideLenisRef = useRef<Lenis | null>(null)
  const isAnimatingRef = useRef(false)
  const lastBoundaryHitRef = useRef<{ edge: 'top' | 'bottom' | null; time: number }>({ edge: null, time: 0 })
  const boundaryScrollAccumulatorRef = useRef(0)
  const lastScrollTimeRef = useRef(0)
  const homeEndAccumulatorRef = useRef(0)
  const touchStartYRef = useRef(0)
  const touchStartXRef = useRef(0)
  const isTouchActiveRef = useRef(false)

  // Mouse drag-to-scroll support for horizontal carousel
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const startScrollLeftRef = useRef(0)
  const hasMovedRef = useRef(false)

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, categoryIdx: number) => {
    const row = rowRefs.current[categoryIdx]
    if (!row) return
    isDraggingRef.current = true
    hasMovedRef.current = false
    startXRef.current = e.pageX - row.offsetLeft
    startScrollLeftRef.current = row.scrollLeft
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, categoryIdx: number) => {
    if (!isDraggingRef.current) return
    const row = rowRefs.current[categoryIdx]
    if (!row) return
    const x = e.pageX - row.offsetLeft
    const walk = (x - startXRef.current) * 1.5
    if (Math.abs(walk) > 4) {
      hasMovedRef.current = true
    }
    row.scrollLeft = startScrollLeftRef.current - walk
    handleRowScroll(categoryIdx)
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  const scrollRow = (categoryIdx: number, direction: 'left' | 'right') => {
    const row = rowRefs.current[categoryIdx]
    if (!row) return
    const oneSetWidth = row.scrollWidth / 3
    if (oneSetWidth <= 0) return

    // Snap-to-card: find exact pitch from adjacent cards
    const firstCard = row.querySelector('[data-card]') as HTMLElement | null
    const secondCard = firstCard?.nextElementSibling as HTMLElement | null
    let cardPitch = 285
    if (firstCard && secondCard) {
      cardPitch = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left
    } else if (firstCard) {
      cardPitch = firstCard.offsetWidth + (window.innerWidth < 640 ? 16 : 24)
    }

    const currentPos = row.scrollLeft
    const nearestCardIndex = Math.round(currentPos / cardPitch)
    const targetIndex = direction === 'right' ? nearestCardIndex + 1 : nearestCardIndex - 1
    let targetPos = targetIndex * cardPitch

    // Circular boundary wrap — keep within middle copy territory
    if (direction === 'right' && row.scrollLeft >= oneSetWidth * 1.8) {
      row.scrollLeft -= oneSetWidth
      targetPos -= oneSetWidth
    } else if (direction === 'left' && row.scrollLeft <= oneSetWidth * 0.5) {
      row.scrollLeft += oneSetWidth
      targetPos += oneSetWidth
    }

    row.scrollTo({ left: targetPos, behavior: 'smooth' })
  }

  const handleRowScroll = (categoryIdx: number) => {
    const row = rowRefs.current[categoryIdx]
    if (!row) return
    const oneSetWidth = row.scrollWidth / 3
    if (oneSetWidth <= 0) return

    // Circular doubly linked list behavior:
    if (row.scrollLeft >= oneSetWidth * 2 - 20) {
      row.scrollLeft -= oneSetWidth
    } else if (row.scrollLeft <= 20) {
      row.scrollLeft += oneSetWidth
    }
  }

  // Initialize horizontal scroll to middle copy
  useEffect(() => {
    const initScroll = () => {
      rowRefs.current.forEach((row) => {
        if (row && row.scrollWidth) {
          const oneSetWidth = row.scrollWidth / 3
          if (oneSetWidth > 0 && (row.scrollLeft < 30 || row.scrollLeft < oneSetWidth * 0.5)) {
            row.scrollLeft = oneSetWidth
          }
        }
      })
    }
    const timer = setTimeout(initScroll, 200)
    window.addEventListener('resize', initScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', initScroll)
    }
  }, [framesLoaded, activeIndex])

  // 1. Detect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', listener)
    return () => mediaQuery.removeEventListener('change', listener)
  }, [])

  // Keep ref in sync with state
  useEffect(() => {
    isAnimatingRef.current = isAnimating
  }, [isAnimating])

  // 2. Preload the 118 PNG frames for Home Slide
  useEffect(() => {
    let count = 0
    const imgs: HTMLImageElement[] = []

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      const padIndex = String(i).padStart(3, '0')
      img.src = `/frames/ezgif-frame-${padIndex}.png`
      img.onload = () => {
        count++
        if (count >= 10) {
          setFramesLoaded(true)
        }
      }
      imgs.push(img)
    }
    imagesRef.current = imgs
  }, [])

  // 3. Draw frame onto canvas
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imagesRef.current[index]
    if (!img || !img.complete) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth || 1920
    const ih = img.naturalHeight || 1080

    const hRatio = cw / iw
    const vRatio = ch / ih
    const ratio = Math.max(hRatio, vRatio)
    const nw = iw * ratio
    const nh = ih * ratio

    // Horizontal positioning:
    // On phones / portrait mobile screens (aspect ratio < 1.0 or window.innerWidth < 768),
    // focus on the right side of the video frame where the waffle plate animation plays!
    const isPhone = (cw / ch) < 1.0 || window.innerWidth < 768
    let cx = (cw - nw) / 2
    if (isPhone) {
      // Focus on the right side where the plate and waffle stack are assembled
      const focalX = 0.82
      cx = Math.min(0, Math.max(cw - nw, cw * 0.5 - nw * focalX))
    }
    const cy = (ch - nh) / 2

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, cx, cy, nw, nh)
  }, [])

  // Handle canvas sizing for Retina / High DPI
  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      drawFrame(currentFrameRef.current)
    }
    updateCanvasSize()
    window.addEventListener('resize', updateCanvasSize)
    return () => window.removeEventListener('resize', updateCanvasSize)
  }, [drawFrame, framesLoaded])

  // 4. Move to a specific slide index
  const goToSlide = useCallback((targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= TOTAL_SLIDES) return
    if (isAnimatingRef.current) return

    setIsAnimating(true)
    isAnimatingRef.current = true

    // If moving down, reset the target slide scroll to top
    if (targetIndex > activeIndex) {
      const nextWrapper = slideWrapperRefs.current[targetIndex]
      if (nextWrapper) nextWrapper.scrollTop = 0
    }

    // If moving to Home (0), ensure window is at top so Home slides smoothly to top of window
    if (targetIndex === 0) {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0, { duration: 0.8 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    setActiveIndex(targetIndex)

    if (targetIndex > 0) {
      window.dispatchEvent(
        new CustomEvent('app:hero-progress', {
          detail: { progress: 1, activeIndex: targetIndex },
        })
      )
    } else {
      window.dispatchEvent(
        new CustomEvent('app:hero-progress', {
          detail: { progress: currentFrameRef.current / (TOTAL_FRAMES - 1), activeIndex: 0 },
        })
      )
    }

    setTimeout(() => {
      setIsAnimating(false)
      isAnimatingRef.current = false
      boundaryScrollAccumulatorRef.current = 0
      homeEndAccumulatorRef.current = 0
    }, 800)
  }, [activeIndex])

  // Listen to custom navigation events (from Navbar or buttons)
  useEffect(() => {
    const handleCustomNav = (e: Event) => {
      const customEvent = e as CustomEvent<{ index: number }>
      if (customEvent.detail && typeof customEvent.detail.index === 'number') {
        goToSlide(customEvent.detail.index)
      }
    }
    window.addEventListener('app:go-slide', handleCustomNav)
    return () => window.removeEventListener('app:go-slide', handleCustomNav)
  }, [goToSlide])

  // Strict Home Section Scroll Guard: if (progress !== 100) { don't scroll }
  // Only applies to the Home section (Slide 0) and nowhere else
  useEffect(() => {
    const isHomeIncomplete = activeIndex === 0 && currentFrameDisplay < TOTAL_FRAMES - 1
    if (isHomeIncomplete) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      getLenis()?.stop()
      if (window.scrollY > 0) {
        window.scrollTo(0, 0)
      }
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      getLenis()?.start()
    }

    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      getLenis()?.start()
    }
  }, [activeIndex, currentFrameDisplay])

  // 5. Manage internal Lenis smooth scroll instance (Duration: 1.2s) for active content slides (1..4)
  useEffect(() => {
    if (activeIndex === 0) return // Home slide uses canvas frame scrubbing

    const wrapper = slideWrapperRefs.current[activeIndex]
    const content = slideContentRefs.current[activeIndex]
    if (!wrapper || !content) return

    const slideLenis = new Lenis({
      wrapper,
      content,
      eventsTarget: stageRef.current || wrapper,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: () => false,
    })

    slideLenisRef.current = slideLenis

    let rafId: number
    function raf(time: number) {
      slideLenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      slideLenis.destroy()
      slideLenisRef.current = null
    }
  }, [activeIndex])

  // 6. Wheel Listener for the 5-Slide Showcase
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const handleWheel = (e: WheelEvent) => {
      // Check if window is scrolled away below the showcase stage
      if (window.scrollY > 10) {
        return
      }

      // If user is inside the showcase stage, prevent window scroll hijacking
      e.preventDefault()

      if (isAnimatingRef.current) return

      const now = Date.now()

      // --- SLIDE 0: HOME / HERO (118-Frame Video Animation) ---
      if (activeIndex === 0) {
        if (e.deltaY > 0) {
          // Scrolling DOWN on Home: Scrub forward 2X FASTER
          if (currentFrameRef.current < TOTAL_FRAMES - 1) {
            const step = Math.max(2, Math.round(Math.abs(e.deltaY) / 14))
            const nextFrame = Math.min(TOTAL_FRAMES - 1, currentFrameRef.current + step)
            currentFrameRef.current = nextFrame
            setCurrentFrameDisplay(nextFrame)
            requestAnimationFrame(() => drawFrame(nextFrame))
            window.dispatchEvent(
              new CustomEvent('app:hero-progress', {
                detail: { progress: nextFrame / (TOTAL_FRAMES - 1), activeIndex: 0 },
              })
            )

            if (nextFrame >= TOTAL_FRAMES - 1) {
              isAnimationDoneRef.current = true
              homeEndAccumulatorRef.current = 0
            }
            return
          }

          // Video animation is OVER: light flick advances directly to Menu Course 1
          if (now - lastScrollTimeRef.current > 400) {
            homeEndAccumulatorRef.current = 0
          }
          lastScrollTimeRef.current = now
          homeEndAccumulatorRef.current += Math.abs(e.deltaY)

          if (homeEndAccumulatorRef.current < 50) {
            return
          }

          homeEndAccumulatorRef.current = 0
          goToSlide(1)
        } else if (e.deltaY < 0) {
          // Scrolling UP on Home
          if (currentFrameRef.current > 0) {
            const step = Math.max(2, Math.round(Math.abs(e.deltaY) / 14))
            const nextFrame = Math.max(0, currentFrameRef.current - step)
            currentFrameRef.current = nextFrame
            setCurrentFrameDisplay(nextFrame)
            requestAnimationFrame(() => drawFrame(nextFrame))
            window.dispatchEvent(
              new CustomEvent('app:hero-progress', {
                detail: { progress: nextFrame / (TOTAL_FRAMES - 1), activeIndex: 0 },
              })
            )

            if (nextFrame < TOTAL_FRAMES - 1) {
              isAnimationDoneRef.current = false
            }
          }
        }
        return
      }

      // --- SLIDES 1, 2, 3: MENU COURSES ---
      // Check if mouse is hovering over the horizontal cards carousel track with horizontal gesture or shift key
      const target = e.target as HTMLElement | null
      const isOverCarousel = target?.closest('.carousel-track')
      const isHorizontalGesture = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey

      if (isOverCarousel && isHorizontalGesture && activeIndex >= 1 && activeIndex <= 3) {
        const row = rowRefs.current[activeIndex - 1]
        if (row) {
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
          row.scrollLeft += delta
          handleRowScroll(activeIndex - 1)
        }
        return
      }

      if (e.deltaY > 0) {
        // SCROLLING DOWN
        if (now - lastScrollTimeRef.current > 400) {
          boundaryScrollAccumulatorRef.current = 0
        }
        lastScrollTimeRef.current = now
        boundaryScrollAccumulatorRef.current += Math.abs(e.deltaY)

        // Require deliberate smooth scroll delta before advancing to next slide
        if (boundaryScrollAccumulatorRef.current < 150) {
          return
        }

        boundaryScrollAccumulatorRef.current = 0

        if (activeIndex < TOTAL_SLIDES - 1) {
          // Advance to next slide via curtain-reveal (Slide 1 -> Slide 2 -> Slide 3)
          goToSlide(activeIndex + 1)
        } else {
          // 3rd CATEGORY (Specials) REACHED: Smoothly release to Highlights (#featured)
          const mainLenis = getLenis()
          if (mainLenis) {
            mainLenis.scrollTo('#featured', { duration: 1.2 })
          } else {
            document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' })
          }
        }
      } else if (e.deltaY < 0) {
        // SCROLLING UP
        if (now - lastScrollTimeRef.current > 400) {
          boundaryScrollAccumulatorRef.current = 0
        }
        lastScrollTimeRef.current = now
        boundaryScrollAccumulatorRef.current += Math.abs(e.deltaY)

        if (boundaryScrollAccumulatorRef.current < 150) {
          return
        }

        boundaryScrollAccumulatorRef.current = 0

        // Drop previous slide back down
        goToSlide(activeIndex - 1)
      }
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => stage.removeEventListener('wheel', handleWheel)
  }, [activeIndex, goToSlide, drawFrame])

  // 7. Touch handling for mobile devices
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const handleTouchStart = (e: TouchEvent) => {
      // Record initial touch coordinates - NEVER preventDefault() here so clicks & taps work!
      touchStartYRef.current = e.touches[0].clientY
      touchStartXRef.current = e.touches[0].clientX
      isTouchActiveRef.current = true
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouchActiveRef.current || isAnimatingRef.current) return

      const touchCurrentX = e.touches[0].clientX
      const touchCurrentY = e.touches[0].clientY
      const deltaX = touchStartXRef.current - touchCurrentX
      const deltaY = touchStartYRef.current - touchCurrentY
      const absX = Math.abs(deltaX)
      const absY = Math.abs(deltaY)

      // If user is swiping horizontally on a carousel row, allow native smooth horizontal touch scroll!
      const target = e.target as HTMLElement | null
      const isOverCarousel = target?.closest('.carousel-track')
      if (isOverCarousel && absX > absY) {
        return // Let horizontal touch drag happen naturally!
      }

      // If vertical motion is dominant, prevent window scroll hijacking and drive slides/frames
      if (absY > 8) {
        if (e.cancelable) e.preventDefault()
      }

      if (activeIndex === 0) {
        // ALWAYS prevent browser native page scroll while on Home section
        if (e.cancelable) e.preventDefault()

        const isComplete = currentFrameRef.current >= TOTAL_FRAMES - 1

        if (deltaY > 15) {
          // Swipe UP: scrub frames forward 2X FASTER
          if (!isComplete) {
            const step = Math.max(2, Math.round(absY / 8))
            const nextFrame = Math.min(TOTAL_FRAMES - 1, currentFrameRef.current + step)
            currentFrameRef.current = nextFrame
            setCurrentFrameDisplay(nextFrame)
            drawFrame(nextFrame)
            window.dispatchEvent(
              new CustomEvent('app:hero-progress', {
                detail: { progress: nextFrame / (TOTAL_FRAMES - 1), activeIndex: 0 },
              })
            )
            touchStartYRef.current = touchCurrentY
          } else {
            // ONLY when waffle is 100% complete: advance to Menu Slide 1!
            setSwipeHintDismissed(true)
            goToSlide(1)
            isTouchActiveRef.current = false
          }
        } else if (deltaY < -15) {
          // Swipe DOWN: scrub backwards
          if (currentFrameRef.current > 0) {
            const step = Math.max(2, Math.round(absY / 8))
            const nextFrame = Math.max(0, currentFrameRef.current - step)
            currentFrameRef.current = nextFrame
            setCurrentFrameDisplay(nextFrame)
            drawFrame(nextFrame)
            window.dispatchEvent(
              new CustomEvent('app:hero-progress', {
                detail: { progress: nextFrame / (TOTAL_FRAMES - 1), activeIndex: 0 },
              })
            )
            touchStartYRef.current = touchCurrentY
          }
        }
        return
      }

      // Menu Courses (Slides 1, 2, 3)
      if (deltaY > 35) {
        if (activeIndex < TOTAL_SLIDES - 1) {
          goToSlide(activeIndex + 1)
        } else {
          getLenis()?.scrollTo('#featured', { duration: 1.2 })
        }
        isTouchActiveRef.current = false
      } else if (deltaY < -35) {
        goToSlide(activeIndex - 1)
        isTouchActiveRef.current = false
      }
    }

    const handleTouchEnd = () => {
      isTouchActiveRef.current = false
    }

    stage.addEventListener('touchstart', handleTouchStart, { passive: true })
    stage.addEventListener('touchmove', handleTouchMove, { passive: false })
    stage.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      stage.removeEventListener('touchstart', handleTouchStart)
      stage.removeEventListener('touchmove', handleTouchMove)
      stage.removeEventListener('touchend', handleTouchEnd)
    }
  }, [activeIndex, goToSlide, drawFrame])

  return (
    <div
      ref={stageRef}
      id="menu"
      data-lenis-prevent="true"
      className="relative w-full h-[100dvh] overflow-hidden select-none"
      style={{ backgroundColor: 'var(--color-bg)', touchAction: activeIndex === 0 ? 'none' : 'pan-y' }}
    >
      {/* Floating Category Indicator Tabs (Visible on Menu Course Slides 1, 2, 3) */}
      {activeIndex >= 1 && activeIndex <= 3 && (
        <div className="absolute top-[68px] sm:top-20 left-1/2 -translate-x-1/2 z-[55] flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 rounded-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md shadow-lg border border-blue-100 dark:border-blue-900 transition-all duration-300 max-w-[95vw]">
          {MENU_CATEGORIES.map((cat, idx) => {
            const slideIndex = idx + 1 // Slide 1, 2, 3
            const isActive = activeIndex === slideIndex
            const shortTitle = cat.title.replace('Handcrafted ', '').replace('Artisan ', '').replace('Signature ', '')
            const desktopTitle = idx === 2 ? 'Signature Specials' : shortTitle
            return (
              <button
                key={cat.id}
                onClick={() => goToSlide(slideIndex)}
                className={`px-3 sm:px-5 py-1 sm:py-2 text-[11px] sm:text-xs font-bold rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#015de4] text-white shadow-md shadow-blue-500/25 scale-105'
                    : 'text-[#015de4] dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40'
                }`}
              >
                <span className="hidden sm:inline mr-1 opacity-70">0{idx + 1}.</span>
                <span className="sm:hidden">{shortTitle}</span>
                <span className="hidden sm:inline">{desktopTitle}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Mobile Slide Indicator Dots — bottom of slides 1-3, hidden on md+ */}
      {activeIndex >= 1 && activeIndex <= 3 && (
        <div className="absolute bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 z-[60] flex md:hidden gap-2 items-center">
          {MENU_CATEGORIES.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => goToSlide(i + 1)}
              animate={{
                width: activeIndex === i + 1 ? 22 : 8,
                backgroundColor: activeIndex === i + 1 ? '#015de4' : 'rgba(1,93,228,0.3)',
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="h-2 rounded-full border border-[#015de4]/50"
            />
          ))}
        </div>
      )}

      {/* Mobile "Swipe Up" hint on Home slide (Slide 0) — hidden on md+ */}
      {activeIndex === 0 && !swipeHintDismissed && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 md:hidden z-20 pointer-events-none"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[10px] text-white/80 font-bold tracking-widest uppercase drop-shadow-md">Swipe up</span>
          <ChevronUp size={18} className="text-white/80 drop-shadow-md" />
        </motion.div>
      )}

      {/* ========================================================================= */}
      {/* SLIDE 0: HOME / HERO SECTION (118-Frame Gourmet Waffle Assembly)          */}
      {/* ========================================================================= */}
      <div
        id="hero"
        style={{
          zIndex: 50,
          pointerEvents: activeIndex > 0 ? 'none' : 'auto',
          transform: `translate3d(0, ${activeIndex > 0 ? '-100%' : '0%'}, 0)`,
          transition: prefersReducedMotion ? 'none' : 'transform 700ms cubic-bezier(0.65, 0, 0.35, 1)',
          willChange: 'transform',
          touchAction: 'none',
        }}
        className="absolute inset-0 w-full h-full shadow-2xl overflow-hidden flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: '100%', height: '100%' }}
        />

        {!framesLoaded && (
          <div
            className="absolute inset-0 bg-cover bg-right sm:bg-center"
            style={{ backgroundImage: 'url(/frames/ezgif-frame-001.png)' }}
          />
        )}

        {/* Dynamic Synchronized Hero Content Overlay */}
        {(() => {
          const scrubP = currentFrameDisplay / (TOTAL_FRAMES - 1)
          const badgeP = Math.min(1, Math.max(0, (scrubP - 0.02) / 0.28))
          const titleP = Math.min(1, Math.max(0, (scrubP - 0.12) / 0.40))
          const subP = Math.min(1, Math.max(0, (scrubP - 0.38) / 0.36))
          const btnP = Math.min(1, Math.max(0, (scrubP - 0.60) / 0.32))

          return (
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pointer-events-none">
              <div className="max-w-xl pointer-events-auto">
                {/* Artisan Patisserie Badge */}
                <div
                  style={{
                    opacity: badgeP,
                    transform: `translate3d(0, ${(1 - badgeP) * -30}px, 0)`,
                    transition: prefersReducedMotion ? 'none' : 'opacity 100ms linear, transform 100ms ease-out',
                  }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border border-blue-100 dark:border-blue-900 text-[#015de4] dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm"
                >
                  <Sparkles size={14} />
                  <span>Artisan Gourmet Patisserie</span>
                </div>

                <h1
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    opacity: titleP,
                    transform: `translate3d(0, ${(1 - titleP) * -55}px, 0)`,
                    transition: prefersReducedMotion ? 'none' : 'opacity 120ms linear, transform 120ms ease-out',
                  }}
                  className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-5 text-[#015de4]"
                >
                  HAPPY<br />BEGINNING
                </h1>

                <p
                  style={{
                    opacity: subP,
                    transform: `translate3d(0, ${(1 - subP) * -40}px, 0)`,
                    transition: prefersReducedMotion ? 'none' : 'opacity 120ms linear, transform 120ms ease-out',
                  }}
                  className="text-lg sm:text-2xl text-slate-700 dark:text-slate-200 font-light mb-8 max-w-md tracking-wide leading-relaxed"
                >
                  Where Every Bite Tells a Story of Sweet Indulgence
                </p>

                <div
                  style={{
                    opacity: btnP,
                    transform: `translate3d(0, ${(1 - btnP) * -25}px, 0) scale(${0.92 + btnP * 0.08})`,
                    pointerEvents: btnP > 0.4 ? 'auto' : 'none',
                    transition: prefersReducedMotion ? 'none' : 'opacity 120ms linear, transform 120ms ease-out',
                  }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
                >
                  <button
                    onClick={() => goToSlide(1)}
                    className="bg-[#015de4] hover:bg-[#013ec4] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:scale-105 active:scale-95 cursor-pointer text-center"
                  >
                    Explore Menu
                  </button>
                  <button
                    onClick={() => {
                      const lenis = getLenis()
                      if (lenis) {
                        lenis.scrollTo('#about', { duration: 1.2 })
                      } else {
                        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="bg-white/90 hover:bg-[#015de4] text-[#015de4] hover:text-white border-2 border-[#015de4] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer text-center"
                  >
                    Our Story
                  </button>
                </div>
              </div>
            </div>
          )
        })()}

        {/* Dynamic Real-time Assembly / Crafting Hint Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer"
          onClick={() => {
            if (currentFrameRef.current < TOTAL_FRAMES - 1) {
              const next = Math.min(TOTAL_FRAMES - 1, currentFrameRef.current + 35)
              currentFrameRef.current = next
              setCurrentFrameDisplay(next)
              drawFrame(next)
              window.dispatchEvent(
                new CustomEvent('app:hero-progress', {
                  detail: { progress: next / (TOTAL_FRAMES - 1), activeIndex: 0 },
                })
              )
            } else {
              goToSlide(1)
            }
          }}
        >
          {currentFrameDisplay < 10 ? (
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 dark:bg-black/90 backdrop-blur-md shadow-xl border border-blue-100 dark:border-blue-900 text-[#015de4] dark:text-blue-300 text-xs font-bold uppercase tracking-widest"
            >
              <span>Scroll or Swipe to Craft</span>
              <ChevronDown size={16} />
            </motion.div>
          ) : currentFrameDisplay < TOTAL_FRAMES - 4 ? (
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/95 dark:bg-black/90 backdrop-blur-md shadow-xl border border-blue-100 dark:border-blue-900">
              <div className="w-24 h-1.5 rounded-full bg-blue-100 dark:bg-blue-950 overflow-hidden">
                <div
                  className="h-full bg-[#015de4] rounded-full transition-all duration-75"
                  style={{ width: `${Math.round((currentFrameDisplay / (TOTAL_FRAMES - 1)) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-black text-[#015de4] dark:text-blue-300 tabular-nums">
                Crafting: {Math.round((currentFrameDisplay / (TOTAL_FRAMES - 1)) * 100)}%
              </span>
            </div>
          ) : (
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#015de4] text-white shadow-xl text-xs font-bold uppercase tracking-widest"
            >
              <span>✦ Masterpiece Ready • Scroll to Menu</span>
              <ChevronDown size={16} />
            </motion.div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SLIDES 1, 2, 3: MENU COURSES (Handcrafted Desserts, Shakes, Specials)     */}
      {/* ========================================================================= */}
      {MENU_CATEGORIES.map((category, idx) => {
        const slideIndex = idx + 1 // Slide 1, 2, 3
        const zIndex = 40 - idx * 10 // Slide 1: 40, Slide 2: 30, Slide 3: 20
        const isUnderneath = slideIndex > activeIndex

        let translateY = '0%'
        if (slideIndex < activeIndex) {
          translateY = '-100%'
        }

        return (
          <div
            key={category.id}
            id={category.id}
            style={{
              zIndex: zIndex,
              pointerEvents: slideIndex < activeIndex ? 'none' : 'auto',
              transform: `translate3d(0, ${translateY}, 0)`,
              transition: prefersReducedMotion ? 'none' : 'transform 700ms cubic-bezier(0.65, 0, 0.35, 1)',
              willChange: 'transform',
            }}
            className="absolute inset-0 w-full h-full shadow-2xl"
          >
            {/* Scrollable container with data-lenis-prevent and hidden scrollbars */}
            <div
              ref={(el) => { slideWrapperRefs.current[slideIndex] = el }}
              data-lenis-prevent="true"
              className="w-full h-full overflow-y-auto overscroll-contain pt-[124px] sm:pt-[144px] pb-4 sm:pb-6 px-2 sm:px-6"
              style={{
                backgroundColor: 'var(--color-bg)',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <div
                ref={(el) => { slideContentRefs.current[slideIndex] = el }}
                className="max-w-7xl mx-auto w-full"
              >
                {/* Category Header */}
                <div className="text-center mb-2.5 sm:mb-6">
                  <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1">
                    <Sparkles size={12} />
                    <span>Course 0{idx + 1} of 03</span>
                  </div>
                  <h2
                    className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#015de4] dark:text-[#3b82f6] leading-tight"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {category.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light line-clamp-2 px-4">
                    {category.subtitle}
                  </p>
                </div>

                {/* Horizontal Scrollable Row with Feel Laban Custom Blue Transparent Left/Right Arrows */}
                <div className="relative max-w-7xl mx-auto px-1 sm:px-12 group/carousel">
                  {/* Left Scroll Arrow */}
                  <button
                    onClick={() => scrollRow(idx, 'left')}
                    className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#015de4]/20 hover:bg-[#015de4] text-[#015de4] hover:text-white backdrop-blur-md border border-[#015de4]/40 shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-110 active:scale-95 group/btn"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft size={18} className="group-hover/btn:-translate-x-0.5 transition-transform" />
                  </button>

                  {/* Horizontal Scroll Track - Circular Doubly Linked List with Native Touch Drag & Mouse Support */}
                  <div
                    ref={(el) => { rowRefs.current[idx] = el }}
                    onScroll={() => handleRowScroll(idx)}
                    onMouseDown={(e) => handleMouseDown(e, idx)}
                    onMouseMove={(e) => handleMouseMove(e, idx)}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    className="carousel-track flex gap-4 sm:gap-6 overflow-x-auto pt-2 pb-6 px-2 select-none cursor-grab active:cursor-grabbing"
                    style={{
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                      touchAction: 'pan-x',
                    }}
                  >
                    {[0, 1, 2].map((copyIdx) =>
                      category.items.map((item) => {
                        const cardKey = `${category.id}-${item.id}-copy-${copyIdx}`
                        const isTapped = tappedCard === cardKey
                        return (
                          <motion.div
                            key={cardKey}
                            data-card="true"
                            whileTap={{ scale: 0.97 }}
                            className="flex-none w-[265px] sm:w-80 h-[360px] sm:h-[440px] flex flex-col justify-between rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 ease-out cursor-pointer border-2 border-blue-100 dark:border-blue-900/40 bg-white dark:bg-[#111827]"
                          >
                            {/* Product Photo */}
                            <div className="relative h-36 sm:h-52 overflow-hidden bg-slate-50 dark:bg-slate-900 flex-shrink-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-108"
                                loading="lazy"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                                }}
                              />
                              {item.badge && (
                                <div className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 bg-[#015de4] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full shadow-md">
                                  {item.badge}
                                </div>
                              )}
                            </div>

                            {/* Card Content */}
                            <div className="p-4 sm:p-6 flex flex-col justify-between flex-1">
                              <div>
                                <h3
                                  className="font-black text-base sm:text-xl mb-1 text-[#015de4] dark:text-blue-300 truncate"
                                  style={{ fontFamily: 'Playfair Display, serif' }}
                                  title={item.name}
                                >
                                  {item.name}
                                </h3>
                                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 font-normal">
                                  {item.description}
                                </p>
                              </div>
                              <div className="flex items-center justify-between pt-2.5 border-t border-blue-50 dark:border-gray-800">
                                <div className="flex items-baseline gap-0.5 text-[#015de4] dark:text-[#3b82f6]">
                                  <span className="font-sans font-bold text-sm sm:text-base">₹</span>
                                  <span className="font-sans font-black text-xl sm:text-2xl tracking-tight">
                                    {item.price.replace('₹', '')}
                                  </span>
                                </div>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  animate={isTapped ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                                  transition={{ duration: 0.3, ease: 'easeOut' }}
                                  onClick={() => {
                                    if (hasMovedRef.current) return
                                    setTappedCard(cardKey)
                                    setTimeout(() => setTappedCard(null), 1500)
                                  }}
                                  className={`text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-colors shadow-md hover:shadow-lg cursor-pointer ${
                                    isTapped
                                      ? 'bg-emerald-500'
                                      : 'bg-[#015de4] hover:bg-[#013ec4]'
                                  }`}
                                >
                                  {isTapped ? '✓ Added!' : 'Order Now'}
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        )
                      })
                    )}
                  </div>

                  {/* Right Scroll Arrow */}
                  <button
                    onClick={() => scrollRow(idx, 'right')}
                    className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#015de4]/20 hover:bg-[#015de4] text-[#015de4] hover:text-white backdrop-blur-md border border-[#015de4]/40 shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-110 active:scale-95 group/btn"
                    aria-label="Scroll right"
                  >
                    <ChevronRight size={22} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Ambient dimming overlay for underlying slides */}
            <div
              style={{
                opacity: isUnderneath ? 0.35 : 0,
                transition: prefersReducedMotion ? 'none' : 'opacity 700ms ease',
                pointerEvents: isUnderneath ? 'auto' : 'none',
              }}
              className="absolute inset-0 bg-[#015de4]/20 dark:bg-black/40 z-30"
            />
          </div>
        )
      })}
    </div>
  )
}
