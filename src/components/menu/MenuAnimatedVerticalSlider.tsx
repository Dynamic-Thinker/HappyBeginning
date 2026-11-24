import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react'

export interface FloaterItem {
  src: string
  x: number // percent 0-100 across screen
  y: number // percent 0-100 across screen
  rotation: number
  desktopSize: number
  mobileSize: number
  animationType: 'sway' | 'pulse' | 'spin'
  delay: number
  blur?: number
  isCorner?: boolean
}

export interface MenuCategorySlideData {
  id: string
  slug: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  startingPrice: string
  badge: string
  image: string
  watermarkWord: string
  isWaffle?: boolean
  bgLight: string
  bgDark: string
  floaters: FloaterItem[]
}

export const MENU_SLIDES: MenuCategorySlideData[] = [
  {
    id: 'bowl-cakes',
    slug: 'bowl-cakes',
    title: 'Layered Bowl Cakes',
    shortTitle: 'Bowl Cakes',
    tagline: '500 ml Layered Indulgence',
    description: 'Layered 500 ml bowls of soft sponge, rich Belgian ganache, and crunchy toppings.',
    startingPrice: '₹120',
    badge: 'Signature Format',
    watermarkWord: 'BOWL CAKES',
    image: '/assets/menu/hero_tight/signature_bowl_cake-transparent.png',
    bgLight: 'linear-gradient(180deg, #FDF9F4 0%, #F8EFE4 50%, #F3E5D5 100%)',
    bgDark: 'linear-gradient(180deg, #150E0C 0%, #1A110E 50%, #221410 100%)',
    floaters: [
      { src: '/assets/menu/floating/choco_item_1.png', x: 25, y: 17, rotation: -12, desktopSize: 105, mobileSize: 42, animationType: 'sway', delay: -1.2 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 68, y: 23, rotation: 18, desktopSize: 115, mobileSize: 45, animationType: 'pulse', delay: -2.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 18, y: 51, rotation: 10, desktopSize: 90, mobileSize: 36, animationType: 'spin', delay: -0.8 },
      { src: '/assets/menu/floating/choco_item_11.png', x: 84, y: 48, rotation: -15, desktopSize: 105, mobileSize: 40, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating/berry_item_7.png', x: 67, y: 64, rotation: 22, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_16.png', x: 2, y: 70, rotation: -8, desktopSize: 210, mobileSize: 0, animationType: 'sway', delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_17.png', x: 90, y: 7, rotation: 14, desktopSize: 190, mobileSize: 0, animationType: 'pulse', delay: -2.0, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'choco-laban',
    slug: 'choco-laban',
    title: 'Choco Laban Bowls',
    shortTitle: 'Choco Laban',
    tagline: 'Velvety Cream & Roasted Kunafa',
    description: 'Velvety cream, soft cake, melted chocolate, and roasted crunchy kunafa layers.',
    startingPrice: '₹199',
    badge: 'Trending & Viral',
    watermarkWord: 'CHOCO LABAN',
    image: '/assets/menu/hero_tight/triple_addiction-transparent.png',
    bgLight: 'linear-gradient(180deg, #F8F9F3 0%, #EFF4E3 50%, #E3ECD0 100%)',
    bgDark: 'linear-gradient(180deg, #0D140C 0%, #111A10 50%, #172415 100%)',
    floaters: [
      { src: '/assets/menu/floating/choco_item_2.png', x: 26, y: 16, rotation: -15, desktopSize: 110, mobileSize: 44, animationType: 'pulse', delay: -1.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 69, y: 22, rotation: 20, desktopSize: 115, mobileSize: 42, animationType: 'sway', delay: -2.2 },
      { src: '/assets/menu/floating/berry_item_14.png', x: 17, y: 52, rotation: 8, desktopSize: 85, mobileSize: 34, animationType: 'spin', delay: -3.4 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 85, y: 49, rotation: -22, desktopSize: 105, mobileSize: 40, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_14.png', x: 66, y: 65, rotation: 12, desktopSize: 80, mobileSize: 34, animationType: 'pulse', delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_19.png', x: 2, y: 71, rotation: 15, desktopSize: 205, mobileSize: 0, animationType: 'sway', delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_16.png', x: 89, y: 8, rotation: -10, desktopSize: 185, mobileSize: 0, animationType: 'pulse', delay: -2.7, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'waffles',
    slug: 'waffles',
    title: 'Chocolate Loaded Waffles',
    shortTitle: 'Waffles',
    tagline: 'Freshly Baked Belgian Pockets',
    description: 'Crisp golden Belgian waffles loaded with warm melted chocolate and premium toppings.',
    startingPrice: '₹89',
    badge: 'Freshly Baked',
    watermarkWord: 'BELGIAN WAFFLES',
    image: '/assets/menu/hero_tight/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    isWaffle: true,
    bgLight: 'linear-gradient(180deg, #FFF9F2 0%, #FDF1E2 50%, #F8E4CE 100%)',
    bgDark: 'linear-gradient(180deg, #181109 0%, #20160B 50%, #2A1D0E 100%)',
    floaters: [
      { src: '/assets/menu/floating/choco_item_6.png', x: 25, y: 18, rotation: 14, desktopSize: 115, mobileSize: 45, animationType: 'sway', delay: -2.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 67, y: 24, rotation: -18, desktopSize: 100, mobileSize: 40, animationType: 'pulse', delay: -0.9 },
      { src: '/assets/menu/floating/berry_item_8.png', x: 19, y: 50, rotation: -10, desktopSize: 95, mobileSize: 36, animationType: 'spin', delay: -1.4 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 83, y: 47, rotation: 25, desktopSize: 105, mobileSize: 42, animationType: 'sway', delay: -3.0 },
      { src: '/assets/menu/floating/berry_item_9.png', x: 68, y: 64, rotation: -5, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -2.3 },
      { src: '/assets/menu/floating/choco_item_17.png', x: 2, y: 70, rotation: 10, desktopSize: 200, mobileSize: 0, animationType: 'sway', delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_21.png', x: 90, y: 7, rotation: -12, desktopSize: 195, mobileSize: 0, animationType: 'pulse', delay: -2.4, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'truffle-delight',
    slug: 'truffle-delight-brownie-cups',
    title: 'Truffle Delight Cups',
    shortTitle: 'Truffle Cups',
    tagline: 'Fudgy Layered Brownie Cups',
    description: 'Artisanal fudgy brownie cups layered with rich Belgian ganache and chocolate crisps.',
    startingPrice: '₹159',
    badge: 'Chocolate Heaven',
    watermarkWord: 'TRUFFLE CUPS',
    image: '/assets/menu/hero_tight/triple_choco_delight-transparent.png',
    bgLight: 'linear-gradient(180deg, #FAF4F6 0%, #F5E6EC 50%, #EED5E0 100%)',
    bgDark: 'linear-gradient(180deg, #150B12 0%, #1B0F18 50%, #241420 100%)',
    floaters: [
      { src: '/assets/menu/floating/choco_item_11.png', x: 26, y: 17, rotation: -8, desktopSize: 110, mobileSize: 44, animationType: 'pulse', delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 68, y: 22, rotation: 16, desktopSize: 120, mobileSize: 46, animationType: 'sway', delay: -2.8 },
      { src: '/assets/menu/floating/berry_item_12.png', x: 18, y: 52, rotation: 22, desktopSize: 90, mobileSize: 35, animationType: 'spin', delay: -0.6 },
      { src: '/assets/menu/floating/choco_item_1.png', x: 85, y: 49, rotation: -14, desktopSize: 110, mobileSize: 42, animationType: 'sway', delay: -3.2 },
      { src: '/assets/menu/floating/berry_item_10.png', x: 67, y: 65, rotation: 15, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_19.png', x: 2, y: 72, rotation: -14, desktopSize: 210, mobileSize: 0, animationType: 'sway', delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 89, y: 8, rotation: 18, desktopSize: 190, mobileSize: 0, animationType: 'pulse', delay: -0.9, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'stick-waffles',
    slug: 'stick-waffles-mini-pancakes',
    title: 'Mini Pancakes & Stick Waffles',
    shortTitle: 'Mini Pancakes',
    tagline: 'Fluffy Bite-Sized Street Delights',
    description: 'Fluffy Dutch mini pancakes and stick waffles with rich chocolate drizzles.',
    startingPrice: '₹49',
    badge: 'Street Style & Shareable',
    watermarkWord: 'MINI PANCAKES',
    image: '/assets/menu/hero_tight/kinder_surprise-transparent-bg.png',
    bgLight: 'linear-gradient(180deg, #FDF5F6 0%, #FBE7E9 50%, #F7D6D9 100%)',
    bgDark: 'linear-gradient(180deg, #140A0D 0%, #1C0E13 50%, #25121A 100%)',
    floaters: [
      { src: '/assets/menu/floating/pancake_item_1.png', x: 25, y: 16, rotation: -10, desktopSize: 125, mobileSize: 46, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 69, y: 22, rotation: 15, desktopSize: 100, mobileSize: 40, animationType: 'pulse', delay: -2.3 },
      { src: '/assets/menu/floating/berry_item_6.png', x: 17, y: 51, rotation: -18, desktopSize: 95, mobileSize: 36, animationType: 'spin', delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 84, y: 48, rotation: 12, desktopSize: 90, mobileSize: 36, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating/berry_item_15.png', x: 68, y: 65, rotation: 20, desktopSize: 72, mobileSize: 32, animationType: 'pulse', delay: -1.8 },
      { src: '/assets/menu/floating/berry_item_29.png', x: 2, y: 70, rotation: 12, desktopSize: 215, mobileSize: 0, animationType: 'sway', delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 89, y: 7, rotation: -16, desktopSize: 195, mobileSize: 0, animationType: 'pulse', delay: -2.5, blur: 10, isCorner: true },
    ],
  },
]

export default function MenuAnimatedVerticalSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const isTransitioningRef = useRef(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef(0)
  const touchStartX = useRef(0)
  const prefersReduced = useReducedMotion()

  const goToSlide = useCallback((targetIndex: number, forcedDir?: 1 | -1) => {
    if (isTransitioningRef.current || targetIndex === current) return
    if (targetIndex < 0 || targetIndex >= MENU_SLIDES.length) return

    const dir: 1 | -1 = forcedDir !== undefined ? forcedDir : (targetIndex > current ? 1 : -1)
    isTransitioningRef.current = true
    setDirection(dir)
    setCurrent(targetIndex)

    // Debounce / lock further transition triggers until animation finishes and settles
    setTimeout(() => {
      isTransitioningRef.current = false
    }, 950)
  }, [current])

  // Mouse wheel listener with single-scroll locking and handoff to bottom content
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      // If already animating, lock further triggers
      if (isTransitioningRef.current) {
        e.preventDefault()
        return
      }

      const deltaY = e.deltaY
      if (Math.abs(deltaY) < 22) return

      if (deltaY > 0) {
        // Scrolling down
        if (current < MENU_SLIDES.length - 1) {
          e.preventDefault()
          goToSlide(current + 1, 1)
        } else {
          // On last slide (slide 4): let natural page scroll continue down to #menu-bottom-content
        }
      } else {
        // Scrolling up
        if (current > 0) {
          e.preventDefault()
          goToSlide(current - 1, -1)
        } else {
          // On slide 0, allow natural scroll up to top of page if scrolled
        }
      }
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [current, goToSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown'].includes(e.key)) {
        if (current < MENU_SLIDES.length - 1) {
          e.preventDefault()
          goToSlide(current + 1, 1)
        } else {
          const bottomEl = document.getElementById('menu-bottom-content')
          if (bottomEl) bottomEl.scrollIntoView({ behavior: 'smooth' })
        }
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        if (current > 0) {
          e.preventDefault()
          goToSlide(current - 1, -1)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [current, goToSlide])

  // Touch gesture listeners
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isTransitioningRef.current) return
    const endY = e.changedTouches[0].clientY
    const endX = e.changedTouches[0].clientX
    const deltaY = touchStartY.current - endY
    const deltaX = touchStartX.current - endX

    // Ensure vertical swipe is dominant
    if (Math.abs(deltaY) > 42 && Math.abs(deltaY) > Math.abs(deltaX)) {
      if (deltaY > 0) {
        // Swiped up -> next slide
        if (current < MENU_SLIDES.length - 1) {
          goToSlide(current + 1, 1)
        } else {
          const bottomEl = document.getElementById('menu-bottom-content')
          if (bottomEl) bottomEl.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        // Swiped down -> previous slide
        if (current > 0) {
          goToSlide(current - 1, -1)
        }
      }
    }
  }

  const activeSlide = MENU_SLIDES[current]

  // Image size classes respecting 0.75x waffle proportion
  const imageSizeClasses = activeSlide.isWaffle
    ? 'w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] md:w-[310px] md:h-[310px] lg:w-[370px] lg:h-[370px]'
    : 'w-[240px] h-[240px] sm:w-[310px] sm:h-[310px] md:w-[380px] md:h-[380px] lg:w-[450px] lg:h-[450px]'

  return (
    <div
      ref={sliderRef}
      id="menu-vertical-slider"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[100svh] min-h-[640px] max-h-screen overflow-hidden select-none"
      role="region"
      aria-label="Interactive Menu Category Slider"
    >
      {/* 1. Category Quick-Jump Navigation Tabs */}
      <div className="absolute top-3 sm:top-5 inset-x-0 z-40 flex items-center justify-center px-3 pointer-events-auto">
        <div className="inline-flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-[#241411]/10 dark:border-white/10 shadow-md max-w-full overflow-x-auto scrollbar-none">
          {MENU_SLIDES.map((s, idx) => {
            const isSelected = current === idx
            return (
              <button
                key={s.id}
                onClick={() => goToSlide(idx, idx > current ? 1 : -1)}
                className={`relative px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-xs font-bold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] ${
                  isSelected
                    ? 'text-white'
                    : 'text-[#4A3E3D] dark:text-slate-300 hover:text-[#015de4] dark:hover:text-[#3b82f6]'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeCategoryMenuPill"
                    className="absolute inset-0 rounded-full bg-[#015de4] shadow-sm shadow-blue-500/30"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{s.shortTitle}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Desktop Vertical Slide Progress Pager */}
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3.5 pointer-events-auto">
        {MENU_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => goToSlide(idx, idx > current ? 1 : -1)}
            className="group flex items-center gap-2.5 focus:outline-none py-1"
            aria-label={`Jump to ${s.title}`}
          >
            <span
              className={`text-[11px] font-mono font-bold transition-all ${
                current === idx
                  ? 'text-[#015de4] dark:text-[#3b82f6] opacity-100 scale-105'
                  : 'text-[#4A3E3D] dark:text-slate-400 opacity-0 group-hover:opacity-100'
              }`}
            >
              0{idx + 1}
            </span>
            <span
              className={`w-2.5 rounded-full transition-all duration-300 ${
                current === idx
                  ? 'h-8 bg-[#015de4] shadow-sm shadow-blue-500/50'
                  : 'h-2.5 bg-black/20 dark:bg-white/20 group-hover:bg-[#015de4]/70'
              }`}
            />
          </button>
        ))}
      </div>

      {/* 3. Immersive Animated Slide Canvas with Coordinated Layered Parallax */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          initial={prefersReduced ? { opacity: 0 } : { y: direction > 0 ? '100%' : '-100%', opacity: 1 }}
          animate={prefersReduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { y: direction > 0 ? '-35%' : '35%', opacity: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            background: activeSlide.bgLight,
          }}
        >
          {/* Dark Mode Gradient Overlay */}
          <div
            className="hidden dark:block absolute inset-0 pointer-events-none"
            style={{ background: activeSlide.bgDark }}
          />

          {/* Layer A: Giant Atmospheric Watermark Category Word */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <motion.span
              custom={direction}
              initial={prefersReduced ? { opacity: 0 } : { y: direction * 120, scale: 0.9, opacity: 0 }}
              animate={prefersReduced ? { opacity: 0.05 } : { y: 0, scale: 1, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: -direction * 100, scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13vw] sm:text-[14vw] md:text-[15vw] font-black uppercase tracking-wider text-black/[0.045] dark:text-white/[0.035] leading-none whitespace-nowrap"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {activeSlide.watermarkWord}
            </motion.span>
          </div>

          {/* Layer B: Top Category Badge & Starting Price */}
          <div className="absolute top-19 sm:top-22 lg:top-24 inset-x-0 z-30 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
            <motion.div
              custom={direction}
              initial={prefersReduced ? { opacity: 0 } : { y: direction * 35, opacity: 0 }}
              animate={prefersReduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: -direction * 25, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-[#015de4]/20 dark:border-blue-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs">
                <Sparkles size={12} className="text-amber-400" />
                <span>{activeSlide.badge}</span>
              </span>
              <span className="text-[#604E4B] dark:text-slate-300 text-[11px] sm:text-xs font-semibold">
                Starting from {activeSlide.startingPrice}
              </span>
            </motion.div>
          </div>

          {/* Layer C: Main Food Imagery in Absolute Center (X and Y) with 3D Depth Settle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none">
            {/* Soft Radial Ambient Floor Shadow */}
            <motion.div
              custom={direction}
              initial={prefersReduced ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
              animate={prefersReduced ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-7 sm:h-11 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(36,20,17,0.34) 0%, rgba(36,20,17,0.06) 55%, transparent 75%)',
                filter: 'blur(10px)',
              }}
            />

            {/* Food Product Image */}
            <motion.div
              custom={direction}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : {
                      y: direction > 0 ? 170 : -170,
                      scale: 0.84,
                      rotate: direction > 0 ? -4 : 4,
                      opacity: 0,
                    }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : {
                      y: 0,
                      scale: 1,
                      rotate: 0,
                      opacity: 1,
                    }
              }
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : {
                      y: direction > 0 ? -150 : 150,
                      scale: 0.88,
                      rotate: direction > 0 ? 3 : -3,
                      opacity: 0,
                    }
              }
              transition={{ duration: 0.9, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`${imageSizeClasses} flex items-center justify-center drop-shadow-[0_22px_40px_rgba(36,20,17,0.22)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out hover:scale-103`}
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                draggable={false}
                className="w-full h-full object-contain pointer-events-none"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                }}
              />
            </motion.div>
          </div>

          {/* Layer D: Floating Ingredients with Independent Parallax Speeds & Micro-Animations */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {activeSlide.floaters.map((floater, fIdx) => {
              let animClass = 'animate-micro-sway'
              if (floater.animationType === 'pulse') animClass = 'animate-micro-pulse'
              else if (floater.animationType === 'spin') animClass = 'animate-micro-spin'

              const parallaxFactor = floater.isCorner ? 1.4 : 1.0 + (fIdx % 3) * 0.25

              return (
                <motion.div
                  key={`${activeSlide.id}-floater-${fIdx}`}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          y: direction * 220 * parallaxFactor,
                          rotate: floater.rotation + direction * 16,
                          scale: 0.65,
                          opacity: 0,
                        }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          y: 0,
                          rotate: floater.rotation,
                          scale: 1,
                          opacity: 1,
                        }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          y: -direction * 180 * parallaxFactor,
                          rotate: floater.rotation - direction * 12,
                          scale: 0.7,
                          opacity: 0,
                        }
                  }
                  transition={{
                    duration: 0.95,
                    delay: 0.08 + fIdx * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute ${floater.isCorner ? 'hidden md:block' : ''}`}
                  style={{
                    left: `${floater.x}%`,
                    top: `${floater.y}%`,
                    transform: 'translate(-50%, -50%)',
                    filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 10px 20px rgba(36,20,17,0.15))',
                    zIndex: floater.isCorner ? 5 : 15,
                  }}
                >
                  <img
                    src={floater.src}
                    alt=""
                    draggable={false}
                    className={`object-contain pointer-events-none ${animClass} ${
                      floater.isCorner
                        ? 'w-[160px] h-[160px] lg:w-[210px] lg:h-[210px]'
                        : 'w-[36px] h-[36px] sm:w-[48px] sm:h-[48px] md:w-[70px] md:h-[70px] lg:w-[92px] lg:h-[92px]'
                    }`}
                    style={{
                      animationDelay: `${floater.delay}s`,
                    }}
                  />
                </motion.div>
              )
            })}
          </div>

          {/* Layer E: Bottom Content: Centered between dessert and bottom on mobile, elegantly positioned on desktop */}
          <div className="absolute top-[calc(50%+125px)] bottom-2 sm:bottom-4 inset-x-0 z-30 flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-auto md:top-auto md:bottom-7 lg:bottom-9 md:h-auto">
            <motion.div
              custom={direction}
              initial={prefersReduced ? { opacity: 0 } : { y: direction * 45, opacity: 0 }}
              animate={prefersReduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { y: -direction * 35, opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl mx-auto space-y-1 sm:space-y-2"
            >
              {/* Title */}
              <h2
                className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {activeSlide.title}
              </h2>

              {/* Rephrased Caption (Concise, no truncation, fits cleanly in 1-2 lines) */}
              <p className="text-xs sm:text-sm md:text-sm lg:text-base text-[#3E2F2C] dark:text-slate-200 font-normal leading-relaxed max-w-sm sm:max-w-md mx-auto line-clamp-2">
                {activeSlide.description}
              </p>

              {/* Explore All Button */}
              <div className="pt-1.5 sm:pt-2.5">
                <Link
                  to={`/menu/${activeSlide.slug}/`}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#015de4]"
                >
                  <Sparkles size={16} className="text-amber-300" />
                  <span>Explore All {activeSlide.title}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Layer F: Subtle Scroll Hint Arrow at Bottom */}
          <div className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
            <button
              onClick={() => {
                if (current < MENU_SLIDES.length - 1) {
                  goToSlide(current + 1, 1)
                } else {
                  const bottomSection = document.getElementById('menu-bottom-content')
                  if (bottomSection) bottomSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="pointer-events-auto p-1 text-[#5A4540] dark:text-slate-300 hover:text-[#015de4] transition-colors focus:outline-none"
              aria-label={current < MENU_SLIDES.length - 1 ? 'Next category slide' : 'Scroll to menu details'}
            >
              <ChevronDown size={18} className="animate-bounce" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
