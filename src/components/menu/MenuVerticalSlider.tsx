import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { SkeletonImage } from '../Skeleton'

export interface MenuSlideItem {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  startingPrice: string
  badge: string
  image: string
  isWaffle?: boolean
  floaters: Array<{
    src: string
    x: number // percent 0-100
    y: number // percent 0-100
    rotation: number
    duration: number
    delay: number
    blur?: number
    isCorner?: boolean
  }>
}

const MENU_SLIDES: MenuSlideItem[] = [
  {
    id: 'bowl-cakes',
    slug: 'bowl-cakes',
    title: 'Layered Bowl Cakes',
    tagline: '500 ml Layered Indulgence',
    description: 'Layered 500 ml bowls of soft sponge, rich Belgian ganache, and crunchy toppings.',
    startingPrice: '₹120',
    badge: 'Signature Format',
    image: '/assets/best_seller/signature_bowl_cake-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_1.png', x: 18, y: 22, rotation: -12, duration: 4.2, delay: -1.2 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 80, y: 20, rotation: 18, duration: 3.8, delay: -2.5 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 14, y: 50, rotation: 10, duration: 4.6, delay: -0.8 },
      { src: '/assets/menu/floating/choco_item_11.png', x: 82, y: 48, rotation: -15, duration: 4.0, delay: -3.1 },
      { src: '/assets/menu/floating/choco_item_16.png', x: 4, y: 78, rotation: -8, duration: 5.2, delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_17.png', x: 88, y: 12, rotation: 14, duration: 4.8, delay: -2.0, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'choco-laban',
    slug: 'choco-laban',
    title: 'Choco Laban Bowls',
    tagline: 'Velvety Cream & Roasted Kunafa',
    description: 'Velvety cream, soft cake, melted chocolate, and roasted crunchy kunafa layers.',
    startingPrice: '₹199',
    badge: 'Trending & Viral',
    image: '/assets/best_seller/triple_addiction-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_2.png', x: 16, y: 24, rotation: -15, duration: 4.4, delay: -1.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 82, y: 22, rotation: 20, duration: 3.9, delay: -2.2 },
      { src: '/assets/menu/floating/choco_item_14.png', x: 12, y: 52, rotation: 8, duration: 4.1, delay: -3.4 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 84, y: 50, rotation: -22, duration: 4.7, delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_19.png', x: 5, y: 76, rotation: 15, duration: 5.0, delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_16.png', x: 87, y: 14, rotation: -10, duration: 4.5, delay: -2.7, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'waffles',
    slug: 'waffles',
    title: 'Chocolate Loaded Waffles',
    tagline: 'Freshly Baked Belgian Pockets',
    description: 'Crisp golden Belgian waffles loaded with warm melted chocolate and premium toppings.',
    startingPrice: '₹89',
    badge: 'Freshly Baked',
    image: '/assets/best_seller/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    isWaffle: true,
    floaters: [
      { src: '/assets/menu/floating/choco_item_6.png', x: 18, y: 22, rotation: 14, duration: 4.1, delay: -2.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 80, y: 24, rotation: -18, duration: 4.5, delay: -0.9 },
      { src: '/assets/menu/floating/choco_item_8.png', x: 15, y: 50, rotation: -10, duration: 3.7, delay: -1.4 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 83, y: 52, rotation: 25, duration: 4.3, delay: -3.0 },
      { src: '/assets/menu/floating/choco_item_17.png', x: 4, y: 77, rotation: 10, duration: 5.1, delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_21.png', x: 88, y: 10, rotation: -12, duration: 4.6, delay: -2.4, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'truffle-delight',
    slug: 'truffle-delight-brownie-cups',
    title: 'Truffle Delight Cups',
    tagline: 'Fudgy Layered Brownie Cups',
    description: 'Artisanal fudgy brownie cups layered with rich Belgian ganache and chocolate crisps.',
    startingPrice: '₹159',
    badge: 'Chocolate Heaven',
    image: '/assets/best_seller/triple_choco_delight-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_11.png', x: 17, y: 22, rotation: -8, duration: 4.0, delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 81, y: 20, rotation: 16, duration: 4.4, delay: -2.8 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 13, y: 52, rotation: 22, duration: 3.6, delay: -0.6 },
      { src: '/assets/menu/floating/choco_item_1.png', x: 84, y: 50, rotation: -14, duration: 4.2, delay: -3.2 },
      { src: '/assets/menu/floating/choco_item_19.png', x: 4, y: 78, rotation: -14, duration: 5.3, delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_18.png', x: 87, y: 12, rotation: 18, duration: 4.7, delay: -0.9, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'stick-waffles',
    slug: 'stick-waffles-mini-pancakes',
    title: 'Mini Pancakes & Stick Waffles',
    tagline: 'Fluffy Bite-Sized Street Delights',
    description: 'Fluffy Dutch mini pancakes and stick waffles with rich chocolate drizzles.',
    startingPrice: '₹49',
    badge: 'Street Style & Shareable',
    image: '/assets/best_seller/kinder_surprise-transparent-bg.png',
    floaters: [
      { src: '/assets/menu/floating/pancake_item_1.png', x: 16, y: 22, rotation: -10, duration: 4.3, delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 82, y: 20, rotation: 15, duration: 3.9, delay: -2.3 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 14, y: 52, rotation: -18, duration: 4.5, delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 85, y: 50, rotation: 12, duration: 3.7, delay: -3.1 },
      { src: '/assets/menu/floating/choco_item_19.png', x: 4, y: 76, rotation: 12, duration: 5.2, delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_18.png', x: 86, y: 10, rotation: -16, duration: 4.8, delay: -2.5, blur: 10, isCorner: true },
    ],
  },
]

interface MenuVerticalSliderProps {
  onReachEnd?: () => void
}

export default function MenuVerticalSlider({ onReachEnd }: MenuVerticalSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const containerRef = useRef<HTMLDivElement>(null)
  const isLockedRef = useRef(false)
  const touchStartYRef = useRef<number | null>(null)

  // Navigate to slide with lock to ensure one slide per single scroll
  const changeSlide = useCallback((nextIdx: number, dir: 1 | -1) => {
    setDirection(dir)
    setCurrentIndex(nextIdx)
    isLockedRef.current = true
    setTimeout(() => {
      isLockedRef.current = false
    }, 650)
  }, [])

  const handleNext = useCallback(() => {
    if (isLockedRef.current) return
    if (currentIndex < MENU_SLIDES.length - 1) {
      changeSlide(currentIndex + 1, 1)
    } else {
      // Last slide: trigger smooth scroll down to the rest of the page
      if (onReachEnd) {
        onReachEnd()
      } else {
        const nextElem = containerRef.current?.nextElementSibling
        if (nextElem) {
          nextElem.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }, [currentIndex, changeSlide, onReachEnd])

  const handlePrev = useCallback(() => {
    if (isLockedRef.current) return
    if (currentIndex > 0) {
      changeSlide(currentIndex - 1, -1)
    }
  }, [currentIndex, changeSlide])

  // Wheel handler: single scroll triggers exactly one slide transition
  const handleWheel = (e: React.WheelEvent) => {
    // Only capture wheel events when at the top of the page
    if (window.scrollY > 20) return

    if (Math.abs(e.deltaY) > 20) {
      if (e.deltaY > 0) {
        // Scrolling down
        if (currentIndex < MENU_SLIDES.length - 1) {
          e.preventDefault()
          handleNext()
        } else {
          // On the 5th slide, let user scroll down smoothly to rest of the page
          isLockedRef.current = false
        }
      } else {
        // Scrolling up
        if (currentIndex > 0) {
          e.preventDefault()
          handlePrev()
        }
      }
    }
  }

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return
    const touchEndY = e.changedTouches[0].clientY
    const diffY = touchStartYRef.current - touchEndY
    touchStartYRef.current = null

    // Threshold of 35px for mobile scroll gesture
    if (Math.abs(diffY) > 35) {
      if (diffY > 0) {
        // Swiped up / scroll down
        handleNext()
      } else {
        // Swiped down / scroll up
        handlePrev()
      }
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > 50) return
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        handlePrev()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleNext, handlePrev])

  const slide = MENU_SLIDES[currentIndex]

  // Image sizing: covers 25% to 35% of the screen height without overflowing
  const imageSizeClasses = slide.isWaffle
    ? 'w-[56vw] h-[56vw] max-w-[240px] max-h-[240px] sm:max-w-[280px] sm:max-h-[280px] md:w-[300px] md:h-[300px] lg:w-[340px] lg:h-[340px]'
    : 'w-[64vw] h-[64vw] max-w-[270px] max-h-[270px] sm:max-w-[320px] sm:max-h-[320px] md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px]'

  const transitionEase = [0.22, 1, 0.36, 1] as const

  return (
    <section
      ref={containerRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Menu Dessert Showcase"
      className="relative w-full h-[100dvh] min-h-[600px] max-h-[960px] overflow-hidden select-none touch-pan-y"
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          initial={{ y: direction === 1 ? '100%' : '-100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: direction === 1 ? '-40%' : '40%', opacity: 0 }}
          transition={{ duration: 0.65, ease: transitionEase }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-between px-4 sm:px-6 lg:px-8 pointer-events-auto"
        >
          {/* Top Zone: Category Pill Badge */}
          <div className="pt-16 sm:pt-20 z-20 shrink-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 shadow-xs text-xs font-bold">
              <span className="text-[#015de4] dark:text-[#3b82f6] uppercase tracking-wider text-[11px] sm:text-xs">
                {slide.badge}
              </span>
              <span className="text-slate-300 dark:text-neutral-600">•</span>
              <span className="text-[#604E4B] dark:text-slate-300 text-[11px] sm:text-xs">
                Starting from {slide.startingPrice}
              </span>
            </div>
          </div>

          {/* Central Zone: Absolute Center Dessert Image (25% to 35% Screen Height) */}
          <div className="relative my-auto flex items-center justify-center shrink-0">
            {/* Ambient Radial Ground Shadow directly beneath dessert base */}
            <div
              className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-7 sm:h-11 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(36,20,17,0.38) 0%, rgba(36,20,17,0.08) 55%, transparent 75%)',
                filter: 'blur(9px)',
              }}
            />

            <div className={`${imageSizeClasses} flex items-center justify-center drop-shadow-[0_22px_40px_rgba(36,20,17,0.18)] dark:drop-shadow-[0_22px_40px_rgba(0,0,0,0.5)]`}>
              <SkeletonImage
                src={slide.image}
                alt={slide.title}
                draggable={false}
                containerClassName="w-full h-full flex items-center justify-center"
                className="w-full h-full object-contain pointer-events-none"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                }}
              />
            </div>

            {/* Floating Decorative Elements around Central Dessert */}
            <div className="absolute inset-[-50px] sm:inset-[-80px] pointer-events-none">
              {slide.floaters.map((floater, fIdx) => (
                <div
                  key={fIdx}
                  className={`absolute ${floater.isCorner ? 'hidden md:block' : ''}`}
                  style={{
                    left: `${floater.x}%`,
                    top: `${floater.y}%`,
                    transform: `translate(-50%, -50%) rotate(${floater.rotation}deg)`,
                    filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 8px 16px rgba(36,20,17,0.14))',
                    zIndex: floater.isCorner ? 5 : 12,
                  }}
                >
                  <img
                    src={floater.src}
                    alt=""
                    draggable={false}
                    className="object-contain pointer-events-none w-[30px] h-[30px] sm:w-[42px] sm:h-[42px] md:w-[60px] md:h-[60px] lg:w-[75px] lg:h-[75px]"
                    style={{
                      animation: `hb-float ${floater.duration}s ease-in-out infinite alternate`,
                      animationDelay: `${floater.delay}s`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Zone: Content Centered Between Image Base and Bottom of Screen */}
          <div className="pb-8 sm:pb-12 z-20 flex flex-col items-center justify-center text-center space-y-2.5 sm:space-y-3.5 max-w-lg mx-auto shrink-0">
            {/* Title (scaled to fit mobile screen without line overflow) */}
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight px-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {slide.title}
            </h2>

            {/* Rephrased Caption (Concise, no truncation, fits in 1-2 lines) */}
            <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-200 font-normal leading-relaxed max-w-sm sm:max-w-md mx-auto px-4">
              {slide.description}
            </p>

            {/* Explore All CTA Button (Clean: NO starting price in button, fully visible on desktop & mobile) */}
            <div className="pt-1 sm:pt-2">
              <Link
                to={`/menu/${slide.slug}/`}
                className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation"
              >
                <Sparkles size={16} className="text-amber-300" />
                <span>Explore All {slide.title}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
