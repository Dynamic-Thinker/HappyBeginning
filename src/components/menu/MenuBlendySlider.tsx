import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { SkeletonImage } from '../Skeleton'

export interface BlendyCategory {
  id: string
  slug: string
  name: string
  word: string
  tagline: string
  startingPrice: string
  gradient: string
  productImage: string
  shadowWidth: number
  shadowHeight: number
  floaters: Array<{
    src: string
    x: number // percent 0-100 across frame
    y: number // percent 0-100 across frame
    size: number // px on desktop
    rotation: number
    duration: number
    delay: number
    blur?: number
    isCorner?: boolean
  }>
}

const CATEGORIES: BlendyCategory[] = [
  {
    id: 'bowl-cakes',
    slug: 'bowl-cakes',
    name: 'Bowl Cakes',
    word: 'BOWL CAKES',
    tagline: '500 ml Layered Indulgence • Soft Sponge & Rich Ganache',
    startingPrice: '₹120',
    gradient: 'radial-gradient(ellipse at 50% 40%, #3E2015 0%, #25120B 55%, #130906 100%)',
    productImage: '/assets/best_seller/signature_bowl_cake-transparent.png',
    shadowWidth: 380,
    shadowHeight: 40,
    floaters: [
      { src: '/assets/menu/floating/choco_item_1.png', x: 22, y: 24, size: 105, rotation: -12, duration: 4.2, delay: -1.2 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 74, y: 22, size: 120, rotation: 18, duration: 3.8, delay: -2.5 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 18, y: 56, size: 90, rotation: 10, duration: 4.6, delay: -0.8 },
      { src: '/assets/menu/floating/choco_item_11.png', x: 78, y: 58, size: 110, rotation: -15, duration: 4.0, delay: -3.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 64, y: 72, size: 68, rotation: 25, duration: 3.5, delay: -1.9 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_16.png', x: 3, y: 76, size: 210, rotation: -8, duration: 5.2, delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_17.png', x: 86, y: 8, size: 190, rotation: 14, duration: 4.8, delay: -2.0, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'choco-laban',
    slug: 'choco-laban',
    name: 'Choco Laban',
    word: 'CHOCO LABAN',
    tagline: 'Creamy Velvety Laban Bowl • Pistachio & Roasted Kunafa',
    startingPrice: '₹199',
    gradient: 'radial-gradient(ellipse at 50% 40%, #2A482E 0%, #172D1B 55%, #0B190E 100%)',
    productImage: '/assets/best_seller/triple_addiction-transparent.png',
    shadowWidth: 400,
    shadowHeight: 44,
    floaters: [
      { src: '/assets/menu/floating/choco_item_2.png', x: 20, y: 26, size: 110, rotation: -15, duration: 4.4, delay: -1.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 76, y: 24, size: 115, rotation: 20, duration: 3.9, delay: -2.2 },
      { src: '/assets/menu/floating/choco_item_14.png', x: 16, y: 58, size: 85, rotation: 8, duration: 4.1, delay: -3.4 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 80, y: 55, size: 105, rotation: -22, duration: 4.7, delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_14.png', x: 62, y: 74, size: 80, rotation: 12, duration: 3.6, delay: -0.7 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_19.png', x: 4, y: 74, size: 205, rotation: 15, duration: 5.0, delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_16.png', x: 85, y: 10, size: 185, rotation: -10, duration: 4.5, delay: -2.7, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'waffles',
    slug: 'waffles',
    name: 'Waffles',
    word: 'WAFFLES',
    tagline: 'Crisp Golden Belgian Pockets • Drenched in Warm Chocolate',
    startingPrice: '₹89',
    gradient: 'radial-gradient(ellipse at 50% 40%, #7C3B0B 0%, #4D2104 55%, #240E02 100%)',
    productImage: '/assets/best_seller/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    shadowWidth: 360,
    shadowHeight: 38,
    floaters: [
      { src: '/assets/menu/floating/choco_item_6.png', x: 24, y: 22, size: 115, rotation: 14, duration: 4.1, delay: -2.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 75, y: 26, size: 100, rotation: -18, duration: 4.5, delay: -0.9 },
      { src: '/assets/menu/floating/choco_item_8.png', x: 18, y: 54, size: 95, rotation: -10, duration: 3.7, delay: -1.4 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 79, y: 58, size: 105, rotation: 25, duration: 4.3, delay: -3.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 65, y: 72, size: 70, rotation: -5, duration: 3.9, delay: -2.3 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_17.png', x: 2, y: 75, size: 200, rotation: 10, duration: 5.1, delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_21.png', x: 87, y: 8, size: 195, rotation: -12, duration: 4.6, delay: -2.4, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'truffle-delight',
    slug: 'truffle-delight-brownie-cups',
    name: 'Truffle Cups',
    word: 'TRUFFLE CUPS',
    tagline: 'Artisanal Fudgy Brownie Cups • Belgian Ganache & Nutella',
    startingPrice: '₹159',
    gradient: 'radial-gradient(ellipse at 50% 40%, #441A4B 0%, #280C2E 55%, #140417 100%)',
    productImage: '/assets/best_seller/triple_choco_delight-transparent.png',
    shadowWidth: 390,
    shadowHeight: 42,
    floaters: [
      { src: '/assets/menu/floating/choco_item_11.png', x: 22, y: 24, size: 110, rotation: -8, duration: 4.0, delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 76, y: 20, size: 120, rotation: 16, duration: 4.4, delay: -2.8 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 17, y: 57, size: 90, rotation: 22, duration: 3.6, delay: -0.6 },
      { src: '/assets/menu/floating/choco_item_1.png', x: 81, y: 56, size: 110, rotation: -14, duration: 4.2, delay: -3.2 },
      { src: '/assets/menu/floating/choco_item_10.png', x: 63, y: 73, size: 72, rotation: 15, duration: 3.8, delay: -1.5 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_19.png', x: 3, y: 76, size: 210, rotation: -14, duration: 5.3, delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_18.png', x: 86, y: 9, size: 190, rotation: 18, duration: 4.7, delay: -0.9, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'mini-pancakes',
    slug: 'stick-waffles-mini-pancakes',
    name: 'Mini Pancakes',
    word: 'MINI PANCAKES',
    tagline: 'Fluffy Golden Poffertjes & Stick Waffles • Melted Chocolate',
    startingPrice: '₹49',
    gradient: 'radial-gradient(ellipse at 50% 40%, #5E1729 0%, #3B0C18 55%, #1C040A 100%)',
    productImage: '/assets/best_seller/kinder_surprise-transparent-bg.png',
    shadowWidth: 370,
    shadowHeight: 40,
    floaters: [
      { src: '/assets/menu/floating/pancake_item_1.png', x: 22, y: 22, size: 130, rotation: -10, duration: 4.3, delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 77, y: 22, size: 100, rotation: 15, duration: 3.9, delay: -2.3 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 16, y: 56, size: 95, rotation: -18, duration: 4.5, delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 82, y: 55, size: 90, rotation: 12, duration: 3.7, delay: -3.1 },
      { src: '/assets/menu/floating/choco_item_15.png', x: 64, y: 71, size: 70, rotation: 20, duration: 4.0, delay: -1.8 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_19.png', x: 2, y: 74, size: 215, rotation: 12, duration: 5.2, delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_18.png', x: 85, y: 8, size: 195, rotation: -16, duration: 4.8, delay: -2.5, blur: 10, isCorner: true },
    ],
  },
]

export default function MenuBlendySlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  
  // Navigation tab underline layout state
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 })

  const pointerStartX = useRef<number | null>(null)
  const pointerStartY = useRef<number | null>(null)
  const lastInteractionTime = useRef<number>(Date.now())

  // Measure and align the animated gliding tab underline
  const updateUnderline = useCallback((index: number) => {
    const tabEl = tabsRef.current[index]
    if (tabEl) {
      setUnderlineStyle({
        left: tabEl.offsetLeft,
        width: tabEl.offsetWidth,
      })
    }
  }, [])

  useEffect(() => {
    updateUnderline(currentIndex)
    const handleResize = () => updateUnderline(currentIndex)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [currentIndex, updateUnderline])

  // Core navigation handler with direction
  const goToSlide = useCallback((targetIndex: number, forcedDir?: 1 | -1) => {
    if (targetIndex === currentIndex) return

    const dir = forcedDir !== undefined ? forcedDir : targetIndex > currentIndex ? 1 : -1
    setDirection(dir)
    setCurrentIndex(targetIndex)
    lastInteractionTime.current = Date.now()
  }, [currentIndex])

  const goNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % CATEGORIES.length
    goToSlide(nextIdx, 1)
  }, [currentIndex, goToSlide])

  const goPrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + CATEGORIES.length) % CATEGORIES.length
    goToSlide(prevIdx, -1)
  }, [currentIndex, goToSlide])

  // Autoplay with 6s grace pause on user interaction
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceInteraction = Date.now() - lastInteractionTime.current
      if (timeSinceInteraction >= 6000 && !document.hidden) {
        goNext()
      }
    }, 4200)
    return () => clearInterval(interval)
  }, [goNext])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        lastInteractionTime.current = Date.now()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        lastInteractionTime.current = Date.now()
        goPrev()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev])

  // Wheel horizontal scroll navigation (with debounce)
  const wheelLockRef = useRef(false)
  const handleWheel = (e: React.WheelEvent) => {
    if (wheelLockRef.current) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (Math.abs(delta) > 35) {
      wheelLockRef.current = true
      lastInteractionTime.current = Date.now()
      if (delta > 0) {
        goNext()
      } else {
        goPrev()
      }
      setTimeout(() => {
        wheelLockRef.current = false
      }, 700)
    }
  }

  // Pointer swipe / drag gestures
  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX
    pointerStartY.current = e.clientY
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return
    const diffX = e.clientX - pointerStartX.current
    const diffY = e.clientY - pointerStartY.current
    pointerStartX.current = null
    pointerStartY.current = null

    // Horizontal swipe threshold: > 45px and more horizontal than vertical
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      lastInteractionTime.current = Date.now()
      if (diffX < 0) {
        goNext()
      } else {
        goPrev()
      }
    }
  }

  const currentCategory = CATEGORIES[currentIndex]

  // Measured Transition Curves from Blendy Specification
  const transitionEase = [0.22, 1, 0.36, 1] as const

  return (
    <section
      aria-label="Happy Beginning Flavour Slider"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full h-[92vh] sm:h-[95vh] min-h-[580px] max-h-[960px] overflow-hidden select-none touch-pan-y"
    >
      {/* 1. Animated Slide Stage with Parallax Layer Offsets */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentCategory.id}
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: transitionEase }}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            background: currentCategory.gradient,
          }}
        >
          {/* Subtle Texture & Star Dust Layer */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          {/* A. Giant Background Typography (Word Layer - Parallax factor 0.40) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.h2
              key={`word-${currentCategory.id}`}
              initial={{ x: direction * 280, opacity: 0 }}
              animate={{ x: 0, opacity: 0.95 }}
              exit={{ x: -direction * 220, opacity: 0 }}
              transition={{ duration: 0.8, ease: transitionEase }}
              className="text-[14vw] sm:text-[13vw] lg:text-[11vw] font-black uppercase tracking-tight text-white/95 whitespace-nowrap select-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.35)]"
              style={{
                fontFamily: 'var(--font-heading)',
                letterSpacing: currentCategory.word.length > 10 ? '-0.035em' : '0.01em',
              }}
            >
              {currentCategory.word}
            </motion.h2>
          </div>

          {/* B. Floating Mid-Size Pieces & Corner Bokeh Elements (Parallax factor 0.55 & 0.75) */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              key={`floaters-${currentCategory.id}`}
              initial={{ x: direction * 380 }}
              animate={{ x: 0 }}
              exit={{ x: -direction * 300 }}
              transition={{ duration: 0.85, ease: transitionEase }}
              className="absolute inset-0"
            >
              {currentCategory.floaters.map((floater, fIdx) => (
                <div
                  key={fIdx}
                  className={`absolute ${floater.isCorner ? 'hidden sm:block' : ''}`}
                  style={{
                    left: `${floater.x}%`,
                    top: `${floater.y}%`,
                    width: `${floater.size}px`,
                    height: `${floater.size}px`,
                    transform: `translate(-50%, -50%) rotate(${floater.rotation}deg)`,
                    filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 14px 28px rgba(0,0,0,0.3))',
                    zIndex: floater.isCorner ? 25 : 15,
                  }}
                >
                  <img
                    src={floater.src}
                    alt=""
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none"
                    style={{
                      animation: `hb-float ${floater.duration}s ease-in-out infinite alternate`,
                      animationDelay: `${floater.delay}s`,
                    }}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* C. Ground Ambient Shadow Layer (Parallax factor 0.20) */}
          <motion.div
            key={`shadow-${currentCategory.id}`}
            initial={{ opacity: 0.4, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: transitionEase }}
            className="absolute bottom-[22%] sm:bottom-[18%] left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
            style={{
              width: `${currentCategory.shadowWidth}px`,
              maxWidth: '85vw',
              height: `${currentCategory.shadowHeight}px`,
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 60%, transparent 80%)',
              filter: 'blur(10px)',
            }}
          />

          {/* D. Hero Dessert Product Layer (Centered Above Floor Shadow - Parallax factor 0.15) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 18 }}>
            <motion.div
              key={`product-${currentCategory.id}`}
              initial={{ x: direction * 100, scale: 0.94 }}
              animate={{ x: 0, scale: 1 }}
              exit={{ x: -direction * 80, scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.8, ease: transitionEase }}
              className="relative group cursor-pointer my-auto flex items-center justify-center"
            >
              <div className="w-[68vw] h-[68vw] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] lg:w-[490px] lg:h-[490px] flex items-center justify-center drop-shadow-[0_28px_50px_rgba(0,0,0,0.45)]">
                <SkeletonImage
                  src={currentCategory.productImage}
                  alt={currentCategory.name}
                  draggable={false}
                  containerClassName="w-full h-full flex items-center justify-center"
                  className="w-full h-full object-contain pointer-events-none transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 2. Top Header & Category Navigation Tabs with Gliding Indicator */}
      <div className="absolute top-4 sm:top-6 inset-x-0 z-30 pointer-events-auto px-4 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
          
          {/* Subtle Category Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/25 backdrop-blur-md border border-white/20 text-white/90 text-[11px] font-bold tracking-wider uppercase shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Mogappair East Freshly Crafted</span>
          </div>

          {/* Gliding Underline Category Tabs */}
          <nav
            aria-label="Categories"
            className="relative flex items-center justify-center gap-2 sm:gap-6 md:gap-8 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-lg border border-white/15 overflow-x-auto scrollbar-none max-w-full"
          >
            {CATEGORIES.map((cat, idx) => {
              const isActive = idx === currentIndex
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabsRef.current[idx] = el
                  }}
                  type="button"
                  onClick={() => {
                    lastInteractionTime.current = Date.now()
                    goToSlide(idx)
                  }}
                  className={`relative py-1.5 px-3 sm:px-4 text-xs sm:text-sm font-bold tracking-wide transition-colors duration-300 rounded-full whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    textShadow: '0 1px 4px rgba(0,0,0,0.4)',
                  }}
                >
                  {cat.name}
                </button>
              )
            })}

            {/* Fluid Gliding Underline Indicator */}
            <div
              className="absolute bottom-1 h-[2px] bg-white rounded-full pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                left: `${underlineStyle.left}px`,
                width: `${underlineStyle.width}px`,
              }}
            />
          </nav>
        </div>
      </div>

      {/* 3. Bottom Controls & Direct Product CTA */}
      <div className="absolute bottom-5 sm:bottom-8 inset-x-0 z-30 pointer-events-auto px-4 sm:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          
          {/* Previous Arrow Button */}
          <button
            type="button"
            onClick={() => {
              lastInteractionTime.current = Date.now()
              goPrev()
            }}
            aria-label="Previous category"
            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 active:scale-92 text-white backdrop-blur-md border border-white/25 shadow-lg transition-all"
          >
            <ChevronLeft size={22} className="stroke-[2.5]" />
          </button>

          {/* Central Call-to-Action Pill */}
          <div className="flex flex-col items-center gap-1.5 text-center">
            <Link
              to={`/menu/${currentCategory.slug}/`}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-white/95 hover:bg-white text-[#1E100D] text-xs sm:text-sm font-bold shadow-xl shadow-black/30 active:scale-95 transition-all"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <Sparkles size={16} className="text-amber-500 transition-transform group-hover:rotate-12" />
              <span>Explore All {currentCategory.name}</span>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800">
                (from {currentCategory.startingPrice})
              </span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <span className="text-[10px] sm:text-[11px] font-medium text-white/75 drop-shadow-sm tracking-wider uppercase">
              Swipe, drag, scroll or use arrow keys ← →
            </span>
          </div>

          {/* Next Arrow Button */}
          <button
            type="button"
            onClick={() => {
              lastInteractionTime.current = Date.now()
              goNext()
            }}
            aria-label="Next category"
            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/25 active:scale-92 text-white backdrop-blur-md border border-white/25 shadow-lg transition-all"
          >
            <ChevronRight size={22} className="stroke-[2.5]" />
          </button>
        </div>
      </div>
    </section>
  )
}
