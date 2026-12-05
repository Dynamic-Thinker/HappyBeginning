import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react'
import { SkeletonImage } from '../Skeleton'

export interface FloaterItem {
  src: string
  x: number // percent 0-100 across screen on desktop
  y: number // percent 0-100 across screen on desktop
  desktopSize: number
  mobileX: number // percent 0-100 across screen on mobile (perimeter around dessert)
  mobileY: number // percent 0-100 across screen on mobile (perimeter around dessert)
  mobileSize: number
  rotation: number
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
    badge: 'Signature Edition',
    watermarkWord: 'BOWL CAKES',
    image: '/assets/menu/hero_tight/signature_bowl_cake-transparent.png',
    bgLight: 'linear-gradient(180deg, #FDF9F4 0%, #F8EFE4 50%, #F3E5D5 100%)',
    bgDark: 'linear-gradient(180deg, #150E0C 0%, #1A110E 50%, #221410 100%)',
    floaters: [
      { src: '/assets/menu/floating-clean/whipped_cream_1.png', x: 25, y: 17, desktopSize: 126, mobileX: 16, mobileY: 25, mobileSize: 60, rotation: -12, animationType: 'sway', delay: -1.2 },
      { src: '/assets/menu/floating-clean/brownie_1.png', x: 68, y: 23, desktopSize: 134, mobileX: 83, mobileY: 17, mobileSize: 58, rotation: 16, animationType: 'pulse', delay: -2.5 },
      { src: '/assets/menu/floating-clean/pound_cake_1.png', x: 18, y: 51, desktopSize: 112, mobileX: 14, mobileY: 60, mobileSize: 54, rotation: 8, animationType: 'spin', delay: -0.8 },
      { src: '/assets/menu/floating-clean/choco_chunk_3.png', x: 84, y: 48, desktopSize: 126, mobileX: 86, mobileY: 35, mobileSize: 52, rotation: -14, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating-clean/whipped_cream_2.png', x: 67, y: 64, desktopSize: 96, mobileX: 83, mobileY: 62, mobileSize: 52, rotation: 20, animationType: 'pulse', delay: -1.7 },
      { src: '/assets/menu/floating-clean/choco_cake_slice_1.png', x: 2, y: 70, desktopSize: 250, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: -8, animationType: 'sway', delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating-clean/choco_swirl_1.png', x: 90, y: 7, desktopSize: 230, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: 14, animationType: 'pulse', delay: -2.0, blur: 10, isCorner: true },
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
      { src: '/assets/menu/floating-clean/choco_curl_2.png', x: 26, y: 16, desktopSize: 132, mobileX: 16, mobileY: 25, mobileSize: 58, rotation: -15, animationType: 'pulse', delay: -1.0 },
      { src: '/assets/menu/floating-clean/choco_chunk_4.png', x: 69, y: 22, desktopSize: 138, mobileX: 83, mobileY: 17, mobileSize: 58, rotation: 18, animationType: 'sway', delay: -2.2 },
      { src: '/assets/menu/floating-clean/brownie_4.png', x: 17, y: 52, desktopSize: 108, mobileX: 14, mobileY: 60, mobileSize: 54, rotation: 10, animationType: 'spin', delay: -3.4 },
      { src: '/assets/menu/floating-clean/choco_chunk_2.png', x: 85, y: 49, desktopSize: 126, mobileX: 86, mobileY: 35, mobileSize: 52, rotation: -20, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating-clean/choco_swirl_2.png', x: 66, y: 65, desktopSize: 100, mobileX: 83, mobileY: 62, mobileSize: 50, rotation: 14, animationType: 'pulse', delay: -0.7 },
      { src: '/assets/menu/floating-clean/brownie_2.png', x: 2, y: 71, desktopSize: 245, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: 15, animationType: 'sway', delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating-clean/choco_chunk_4.png', x: 89, y: 8, desktopSize: 220, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: -10, animationType: 'pulse', delay: -2.7, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'waffles',
    slug: 'waffles',
    title: 'Chocolate Loaded Waffles',
    shortTitle: 'Waffles',
    tagline: 'Freshly Baked Belgian Pockets',
    description: 'Freshly baked, golden Belgian Waffles drenched in warm melted chocolate and decadent toppings.',
    startingPrice: '₹89',
    badge: 'Freshly Baked',
    watermarkWord: 'WAFFLES',
    image: '/assets/menu/hero_tight/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    isWaffle: true,
    bgLight: 'linear-gradient(180deg, #FFF9F2 0%, #FDF1E2 50%, #F8E4CE 100%)',
    bgDark: 'linear-gradient(180deg, #181109 0%, #20160B 50%, #2A1D0E 100%)',
    floaters: [
      { src: '/assets/menu/floating-clean/waffle_butter_1.png', x: 25, y: 18, desktopSize: 138, mobileX: 18, mobileY: 26, mobileSize: 62, rotation: 14, animationType: 'sway', delay: -2.1 },
      { src: '/assets/menu/floating-clean/choco_swirl_2.png', x: 67, y: 24, desktopSize: 122, mobileX: 82, mobileY: 17, mobileSize: 54, rotation: -12, animationType: 'pulse', delay: -0.9 },
      { src: '/assets/menu/floating-clean/choco_shard_small.png', x: 19, y: 50, desktopSize: 116, mobileX: 16, mobileY: 59, mobileSize: 52, rotation: -18, animationType: 'spin', delay: -1.4 },
      { src: '/assets/menu/floating-clean/waffle_butter_2.png', x: 83, y: 47, desktopSize: 128, mobileX: 83, mobileY: 36, mobileSize: 56, rotation: 22, animationType: 'sway', delay: -3.0 },
      { src: '/assets/menu/floating-clean/waffle_piece_3.png', x: 68, y: 64, desktopSize: 94, mobileX: 82, mobileY: 61, mobileSize: 50, rotation: 8, animationType: 'pulse', delay: -2.3 },
      { src: '/assets/menu/floating-clean/waffle_butter_1.png', x: 2, y: 70, desktopSize: 240, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: 10, animationType: 'sway', delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating-clean/waffle_piece_2.png', x: 90, y: 7, desktopSize: 235, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: -12, animationType: 'pulse', delay: -2.4, blur: 10, isCorner: true },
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
      { src: '/assets/menu/floating-clean/choco_curl_1.png', x: 26, y: 17, desktopSize: 132, mobileX: 16, mobileY: 25, mobileSize: 58, rotation: -10, animationType: 'pulse', delay: -1.7 },
      { src: '/assets/menu/floating-clean/brownie_4.png', x: 68, y: 22, desktopSize: 142, mobileX: 83, mobileY: 17, mobileSize: 58, rotation: 18, animationType: 'sway', delay: -2.8 },
      { src: '/assets/menu/floating-clean/truffle_bark_3.png', x: 18, y: 52, desktopSize: 112, mobileX: 13, mobileY: 62, mobileSize: 54, rotation: 14, animationType: 'spin', delay: -0.6 },
      { src: '/assets/menu/floating-clean/choco_curl_2.png', x: 85, y: 49, desktopSize: 132, mobileX: 86, mobileY: 35, mobileSize: 54, rotation: -16, animationType: 'sway', delay: -3.2 },
      { src: '/assets/menu/floating-clean/truffle_bark_1.png', x: 67, y: 65, desktopSize: 94, mobileX: 85, mobileY: 63, mobileSize: 50, rotation: 12, animationType: 'pulse', delay: -1.5 },
      { src: '/assets/menu/floating-clean/choco_swirl_2.png', x: 2, y: 72, desktopSize: 245, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: -14, animationType: 'sway', delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating-clean/choco_drop_2.png', x: 89, y: 8, desktopSize: 225, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: 18, animationType: 'pulse', delay: -0.9, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'mini-pancakes',
    slug: 'stick-waffles-mini-pancakes/#mini-pancakes',
    title: 'Mini Pancakes',
    shortTitle: 'Mini Pancakes',
    tagline: 'Fluffy Bite-Sized Dutch Delights',
    description: '8 or 12-piece warm, fluffy bite-sized mini pancakes drenched in decadent chocolate drizzles.',
    startingPrice: '₹99',
    badge: 'Bite-Sized Delight',
    watermarkWord: 'MINI PANCAKES',
    image: '/assets/menu/pastry/mini_pan_cakes.png',
    bgLight: 'linear-gradient(180deg, #FFFDF7 0%, #FDF6E9 50%, #F9EDD6 100%)',
    bgDark: 'linear-gradient(180deg, #16120b 0%, #1c170e 50%, #241e12 100%)',
    floaters: [
      { src: '/assets/menu/floating-clean/pancakes_stack_2.png', x: 25, y: 16, desktopSize: 142, mobileX: 17, mobileY: 25, mobileSize: 62, rotation: -8, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating-clean/pancakes_stack_3.png', x: 69, y: 22, desktopSize: 132, mobileX: 82, mobileY: 17, mobileSize: 58, rotation: 14, animationType: 'pulse', delay: -2.3 },
      { src: '/assets/menu/floating-clean/pancakes_pair.png', x: 17, y: 51, desktopSize: 116, mobileX: 15, mobileY: 61, mobileSize: 56, rotation: -15, animationType: 'spin', delay: -0.7 },
      { src: '/assets/menu/floating-clean/pancake_single.png', x: 84, y: 48, desktopSize: 122, mobileX: 82, mobileY: 34, mobileSize: 54, rotation: 12, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating-clean/pancakes_stack_1.png', x: 68, y: 65, desktopSize: 94, mobileX: 83, mobileY: 61, mobileSize: 52, rotation: 6, animationType: 'pulse', delay: -1.8 },
      { src: '/assets/menu/floating-clean/pancakes_tall_clean.png', x: 2, y: 70, desktopSize: 250, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: 12, animationType: 'sway', delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating-clean/pancakes_stack_2.png', x: 89, y: 7, desktopSize: 230, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: -16, animationType: 'pulse', delay: -2.5, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'stick-waffles',
    slug: 'stick-waffles-mini-pancakes/#stick-waffles',
    title: 'Crispy Stick Waffles',
    shortTitle: 'Stick Waffles',
    tagline: 'On-the-Go Belgian Waffle Sticks',
    description: 'Freshly baked golden waffle sticks coated with Belgian chocolate, Biscoff, and crunchy sprinkles.',
    startingPrice: '₹49',
    badge: 'Street Style & Shareable',
    watermarkWord: 'STICK WAFFLES',
    image: '/assets/menu/hero_tight/stick_waffle-transparent.png',
    bgLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFFDF9 100%)',
    bgDark: 'linear-gradient(180deg, #070d1e 0%, #070d1e 50%, #070d1e 100%)',
    floaters: [
      { src: '/assets/menu/floating-clean/waffle_butter_2.png', x: 24, y: 17, desktopSize: 146, mobileX: 16, mobileY: 25, mobileSize: 60, rotation: -14, animationType: 'sway', delay: -1.6 },
      { src: '/assets/menu/floating-clean/waffle_tri_2.png', x: 70, y: 23, desktopSize: 126, mobileX: 83, mobileY: 17, mobileSize: 56, rotation: 16, animationType: 'pulse', delay: -2.4 },
      { src: '/assets/menu/floating-clean/waffle_piece_2.png', x: 18, y: 50, desktopSize: 132, mobileX: 14, mobileY: 59, mobileSize: 54, rotation: 12, animationType: 'spin', delay: -0.8 },
      { src: '/assets/menu/floating-clean/stick_waffle_whole_1.png', x: 85, y: 48, desktopSize: 120, mobileX: 85, mobileY: 36, mobileSize: 74, rotation: -18, animationType: 'sway', delay: -3.0 },
      { src: '/assets/menu/floating-clean/syrup_splash.png', x: 67, y: 64, desktopSize: 104, mobileX: 82, mobileY: 62, mobileSize: 54, rotation: 8, animationType: 'pulse', delay: -1.9 },
      { src: '/assets/menu/floating-clean/waffle_piece_4.png', x: 2, y: 72, desktopSize: 250, mobileX: 4, mobileY: 72, mobileSize: 0, rotation: 10, animationType: 'sway', delay: -1.2, blur: 9, isCorner: true },
      { src: '/assets/menu/floating-clean/waffle_butter_1.png', x: 90, y: 8, desktopSize: 230, mobileX: 92, mobileY: 8, mobileSize: 0, rotation: -12, animationType: 'pulse', delay: -2.2, blur: 10, isCorner: true },
    ],
  },
]

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return isMobile
}

function getWatermarkClass(word: string) {
  const len = word.length
  if (len > 12) {
    return 'text-[clamp(1.75rem,7vw,6.5rem)]'
  } else if (len > 9) {
    return 'text-[clamp(2.0rem,8.5vw,7.5rem)]'
  } else {
    return 'text-[clamp(2.4rem,11vw,9.5rem)]'
  }
}

export default function MenuAnimatedVerticalSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  
  // Navigation & Transition State Machine
  const isTransitioningRef = useRef(false)
  const activeIndexRef = useRef(0)
  const transitionTimerRef = useRef<number | null>(null)

  // Desktop Wheel & Trackpad Controller Refs
  const wheelAccumulatorRef = useRef(0)
  const lastWheelTimeRef = useRef(0)
  const lastDeltaYRef = useRef(0)
  const isWheelLockedRef = useRef(false)
  const wheelLockTimerRef = useRef<number | null>(null)
  const isCoastingRef = useRef(false)

  // Mobile Touch Tracking (Preserved completely)
  const touchStartY = useRef(0)
  const touchStartX = useRef(0)
  const touchStartTime = useRef(0)
  const isTouchActiveRef = useRef(false)

  const isMobile = useIsMobile()
  const prefersReduced = useReducedMotion()

  // Keep activeIndexRef in sync
  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  const lockWheel = useCallback((durationMs = 520) => {
    isWheelLockedRef.current = true
    isCoastingRef.current = true
    wheelAccumulatorRef.current = 0
    if (wheelLockTimerRef.current !== null) {
      window.clearTimeout(wheelLockTimerRef.current)
    }
    wheelLockTimerRef.current = window.setTimeout(() => {
      isWheelLockedRef.current = false
      wheelAccumulatorRef.current = 0
    }, durationMs)
  }, [])

  const scrollToSection = useCallback(
    (targetIndex: number, forcedDir?: 1 | -1) => {
      if (targetIndex < 0 || targetIndex >= MENU_SLIDES.length) return
      const targetEl = document.getElementById(`menu-slide-${MENU_SLIDES[targetIndex].id}`)
      if (!targetEl) return

      isTransitioningRef.current = true
      lockWheel(520)

      const dir = forcedDir !== undefined ? forcedDir : (targetIndex > activeIndexRef.current ? 1 : -1)
      setDirection(dir)
      setActiveIndex(targetIndex)

      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      })

      // Reset any pending transition fallback timer
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current)
      }

      // Unlock transition after smooth animation settles (520ms)
      transitionTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false
      }, 520)
    },
    [lockWheel]
  )

  // Observe active section when scrolling naturally (e.g. scrollbar dragging)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-slide-index'))
            if (!isNaN(idx)) {
              setActiveIndex((prev) => {
                if (prev !== idx) {
                  setDirection(idx > prev ? 1 : -1)
                  return idx
                }
                return prev
              })
            }
          }
        }
      },
      { threshold: 0.5 }
    )

    MENU_SLIDES.forEach((slide) => {
      const el = document.getElementById(`menu-slide-${slide.id}`)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Desktop Wheel & Trackpad Navigation Controller
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const sliderEl = document.getElementById('menu-slider-sections')
      if (!sliderEl) return

      const scrollY = window.scrollY
      const sliderTop = sliderEl.offsetTop
      const sliderHeight = sliderEl.offsetHeight
      const sliderBottom = sliderTop + sliderHeight

      // Normalize delta across pixel, line, and page modes
      let normalizedDelta = e.deltaY
      if (e.deltaMode === 1) normalizedDelta *= 40
      else if (e.deltaMode === 2) normalizedDelta *= 800

      // Case 1: Scrolling UP near the boundary between #menu-bottom-content and the slider
      if (normalizedDelta < 0 && scrollY >= sliderBottom - 100 && scrollY <= sliderBottom + 50) {
        e.preventDefault()
        scrollToSection(MENU_SLIDES.length - 1, -1)
        return
      }

      // Case 2: Outside the slider sections completely
      if (scrollY < sliderTop - 25 || scrollY > sliderBottom - 80) {
        return
      }

      const now = performance.now()
      const elapsed = now - lastWheelTimeRef.current
      lastWheelTimeRef.current = now
      const currentAbsDelta = Math.abs(normalizedDelta)
      const prevAbsDelta = lastDeltaYRef.current
      lastDeltaYRef.current = currentAbsDelta

      // If there has been a pause (> 75ms) or scroll direction reversed, reset coasting and accumulator
      if (
        elapsed > 75 ||
        (Math.sign(normalizedDelta) !== Math.sign(wheelAccumulatorRef.current) && wheelAccumulatorRef.current !== 0)
      ) {
        isCoastingRef.current = false
        wheelAccumulatorRef.current = 0
      }

      // Case 3: While transition lock is active (520ms cooldown)
      if (isWheelLockedRef.current || isTransitioningRef.current) {
        // Exception: on last slide, allow normal scrolling down into #menu-bottom-content
        if (activeIndexRef.current === MENU_SLIDES.length - 1 && normalizedDelta > 0) {
          return
        }
        e.preventDefault()
        wheelAccumulatorRef.current = 0
        return
      }

      // Case 4: Decaying momentum tail from a previous gesture
      if (isCoastingRef.current) {
        // If the user delivers a distinct new acceleration impulse, break out of coasting
        if (currentAbsDelta > prevAbsDelta + 2.5 && currentAbsDelta >= 6) {
          isCoastingRef.current = false
          wheelAccumulatorRef.current = 0
        } else {
          // Otherwise absorb decaying momentum tail
          if (activeIndexRef.current === MENU_SLIDES.length - 1 && normalizedDelta > 0) {
            return
          }
          e.preventDefault()
          return
        }
      }

      // Case 5: Boundary checks on first and last slides
      // On Slide 0 scrolling UP
      if (activeIndexRef.current === 0 && normalizedDelta < 0) {
        if (scrollY <= 5) {
          // At top of page: allow natural upward scroll / bounce
          return
        } else {
          // Slightly scrolled down into Slide 0: smoothly align to top
          e.preventDefault()
          scrollToSection(0, -1)
          return
        }
      }

      // On Slide 4 (last slide) scrolling DOWN
      if (activeIndexRef.current === MENU_SLIDES.length - 1 && normalizedDelta > 0) {
        // Allow natural smooth page scroll into #menu-bottom-content
        return
      }

      // Case 6: Intentional Delta Accumulation
      e.preventDefault()
      wheelAccumulatorRef.current += normalizedDelta

      // Threshold: 16px accumulated
      // - Mouse wheel: 1 notch (~100px) triggers immediately
      // - Fast trackpad swipe: reaches 16px in 1-2 frames (<30ms)
      // - Slow trackpad swipe: smoothly accumulates 3px + 4px + 5px + 4px = 16px and triggers
      // - Micro-jitter: decays before reaching 16px because elapsed > 75ms resets accumulator
      const THRESHOLD = 16

      if (Math.abs(wheelAccumulatorRef.current) >= THRESHOLD) {
        const isDown = wheelAccumulatorRef.current > 0
        wheelAccumulatorRef.current = 0

        if (isDown) {
          if (activeIndexRef.current < MENU_SLIDES.length - 1) {
            scrollToSection(activeIndexRef.current + 1, 1)
          }
        } else {
          if (activeIndexRef.current > 0) {
            scrollToSection(activeIndexRef.current - 1, -1)
          }
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', handleWheel)
      if (wheelLockTimerRef.current !== null) window.clearTimeout(wheelLockTimerRef.current)
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current)
    }
  }, [scrollToSection])

  // Mobile Touch & Swipe Gesture Controller
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0]
      touchStartY.current = touch.clientY
      touchStartX.current = touch.clientX
      touchStartTime.current = Date.now()
      isTouchActiveRef.current = true
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouchActiveRef.current) return

      const sliderEl = document.getElementById('menu-slider-sections')
      if (!sliderEl) return

      const scrollY = window.scrollY
      const sliderTop = sliderEl.offsetTop
      const sliderHeight = sliderEl.offsetHeight
      const sliderBottom = sliderTop + sliderHeight

      // If outside slider bounds, allow natural touch scroll
      if (scrollY < sliderTop - 25 || scrollY > sliderBottom - 80) return

      // During active transition, block native drag to prevent getting stuck in between
      if (isTransitioningRef.current) {
        if (e.cancelable) e.preventDefault()
        return
      }

      const currentY = e.touches[0].clientY
      const currentX = e.touches[0].clientX
      const diffY = touchStartY.current - currentY
      const diffX = touchStartX.current - currentX

      // Check if gesture is predominantly vertical
      if (Math.abs(diffY) > 8 && Math.abs(diffY) > Math.abs(diffX)) {
        // On slide 4 swiping up (moving down to bottom content), allow native scrolling
        if (activeIndexRef.current === MENU_SLIDES.length - 1 && diffY > 0) {
          return
        }
        // Prevent native partial dragging to avoid intermediate stuck positions
        if (e.cancelable) e.preventDefault()
      }
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isTouchActiveRef.current) return
      isTouchActiveRef.current = false

      if (isTransitioningRef.current) return

      const sliderEl = document.getElementById('menu-slider-sections')
      if (!sliderEl) return

      const scrollY = window.scrollY
      const sliderTop = sliderEl.offsetTop
      const sliderHeight = sliderEl.offsetHeight
      const sliderBottom = sliderTop + sliderHeight

      if (scrollY < sliderTop - 25 || scrollY > sliderBottom - 80) return

      const touch = e.changedTouches[0]
      const deltaY = touchStartY.current - touch.clientY
      const deltaX = touchStartX.current - touch.clientX
      const duration = Date.now() - touchStartTime.current

      // Short, deliberate swipe: 24px within 600ms or 40px anytime
      const isIntentionalSwipe = (Math.abs(deltaY) >= 24 && duration < 600) || Math.abs(deltaY) >= 40

      if (isIntentionalSwipe && Math.abs(deltaY) > Math.abs(deltaX)) {
        if (deltaY > 0) {
          // Swiped UP -> Next slide
          if (activeIndexRef.current < MENU_SLIDES.length - 1) {
            scrollToSection(activeIndexRef.current + 1, 1)
          } else {
            const bottomEl = document.getElementById('menu-bottom-content')
            if (bottomEl) bottomEl.scrollIntoView({ behavior: 'smooth' })
          }
        } else {
          // Swiped DOWN -> Prev slide
          if (activeIndexRef.current > 0) {
            scrollToSection(activeIndexRef.current - 1, -1)
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        }
      }
    }

    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [scrollToSection])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const sliderEl = document.getElementById('menu-slider-sections')
      if (!sliderEl) return

      const scrollY = window.scrollY
      const sliderTop = sliderEl.offsetTop
      const sliderHeight = sliderEl.offsetHeight
      const sliderBottom = sliderTop + sliderHeight

      if (scrollY < sliderTop - 25 || scrollY > sliderBottom - 80) return

      if (['ArrowDown', 'PageDown'].includes(e.key)) {
        if (activeIndexRef.current < MENU_SLIDES.length - 1) {
          e.preventDefault()
          scrollToSection(activeIndexRef.current + 1, 1)
        }
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        if (activeIndexRef.current > 0) {
          e.preventDefault()
          scrollToSection(activeIndexRef.current - 1, -1)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [scrollToSection])

  return (
    <div
      id="menu-slider-sections"
      className="relative w-full"
      role="region"
      aria-label="Happy Beginning Menu Categories"
    >
      {MENU_SLIDES.map((slide, index) => {
        const isActive = activeIndex === index
        const imageSizeClasses = slide.isWaffle
          ? 'w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] md:w-[310px] md:h-[310px] lg:w-[370px] lg:h-[370px]'
          : 'w-[240px] h-[240px] sm:w-[310px] sm:h-[310px] md:w-[380px] md:h-[380px] lg:w-[450px] lg:h-[450px]'

        return (
          <section
            key={slide.id}
            id={`menu-slide-${slide.id}`}
            data-slide-index={index}
            className="relative w-full h-[100svh] min-h-[640px] overflow-hidden select-none"
            style={{ background: slide.bgLight }}
          >
            {/* Dark Mode Surface Overlay */}
            <div
              className="hidden dark:block absolute inset-0 pointer-events-none"
              style={{ background: slide.bgDark }}
            />

            {/* Layer A: Giant Atmospheric Watermark Category Word (Responsively sized, never overflows) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0 px-4">
              <motion.span
                initial={prefersReduced ? { opacity: 0 } : { y: direction * 100, scale: 0.92, opacity: 0 }}
                animate={isActive ? { y: 0, scale: 1, opacity: 1 } : { y: -direction * 80, scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className={`${getWatermarkClass(slide.watermarkWord)} font-black uppercase tracking-tight sm:tracking-normal text-black/[0.045] dark:text-white/[0.035] leading-none text-center max-w-[92vw] truncate select-none`}
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {slide.watermarkWord}
              </motion.span>
            </div>

            {/* Layer B: Top Category Badge & Starting Price
                - On desktop: preserved at sm:top-20 lg:top-24
                - On mobile: positioned centrally at top-[18svh] in the clear space between the 64px header and dessert top
            */}
            <div className="absolute top-[18svh] sm:top-20 lg:top-24 inset-x-0 z-30 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { y: direction * 35, opacity: 0 }}
                animate={isActive ? { y: 0, opacity: 1 } : { y: -direction * 25, opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-[#015de4]/20 dark:border-blue-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs">
                  <Sparkles size={12} className="text-amber-400" />
                  <span>{slide.badge}</span>
                </span>
                <span className="text-[#604E4B] dark:text-slate-300 text-[11px] sm:text-xs font-semibold">
                  Starting from {slide.startingPrice}
                </span>
              </motion.div>
            </div>

            {/* Layer C: Main Food Imagery in Absolute Center (X and Y) with 3D Depth Settle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none">
              {/* Soft Radial Ambient Floor Shadow */}
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
                animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-7 sm:h-11 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(36,20,17,0.34) 0%, rgba(36,20,17,0.06) 55%, transparent 75%)',
                  filter: 'blur(10px)',
                }}
              />

              {/* Food Product Image */}
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        y: direction > 0 ? 150 : -150,
                        scale: 0.86,
                        rotate: direction > 0 ? -3 : 3,
                        opacity: 0,
                      }
                }
                animate={
                  isActive
                    ? {
                        y: 0,
                        scale: 1,
                        rotate: 0,
                        opacity: 1,
                      }
                    : {
                        y: direction > 0 ? -130 : 130,
                        scale: 0.88,
                        opacity: 0,
                      }
                }
                transition={{ duration: 0.85, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${imageSizeClasses} flex items-center justify-center drop-shadow-[0_22px_40px_rgba(36,20,17,0.22)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out hover:scale-103`}
              >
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
              </motion.div>
            </div>

            {/* Layer D: Floating Ingredients with Mobile-Specific Positioning & Desktop Preservation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
              {slide.floaters.map((floater, fIdx) => {
                let animClass = 'animate-micro-sway'
                if (floater.animationType === 'pulse') animClass = 'animate-micro-pulse'
                else if (floater.animationType === 'spin') animClass = 'animate-micro-spin'

                const parallaxFactor = floater.isCorner ? 1.3 : 1.0 + (fIdx % 3) * 0.2

                const floaterContent = (
                  <motion.div
                    key={isMobile ? undefined : `${slide.id}-floater-${fIdx}`}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : {
                            y: direction * 190 * parallaxFactor,
                            rotate: floater.rotation + direction * 14,
                            scale: 0.65,
                            opacity: 0,
                          }
                    }
                    animate={
                      isActive
                        ? {
                            y: 0,
                            rotate: floater.rotation,
                            scale: 1,
                            opacity: 1,
                          }
                        : {
                            y: -direction * 150 * parallaxFactor,
                            scale: 0.7,
                            opacity: 0,
                          }
                    }
                    transition={{
                      duration: 0.9,
                      delay: 0.08 + fIdx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={isMobile ? 'relative' : `absolute ${floater.isCorner ? 'hidden md:block' : ''}`}
                    style={
                      isMobile
                        ? {
                            filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 10px 20px rgba(36,20,17,0.15))',
                          }
                        : {
                            left: `${floater.x}%`,
                            top: `${floater.y}%`,
                            transform: 'translate(-50%, -50%)',
                            filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 10px 20px rgba(36,20,17,0.15))',
                            zIndex: floater.isCorner ? 5 : 25,
                          }
                    }
                  >
                    <img
                      src={floater.src}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      decoding="async"
                      className={`object-contain pointer-events-none select-none ${animClass}`}
                      style={{
                        width: isMobile ? `${floater.mobileSize}px` : `${floater.desktopSize}px`,
                        height: isMobile ? `${floater.mobileSize}px` : `${floater.desktopSize}px`,
                        animationDelay: `${floater.delay}s`,
                      }}
                    />
                  </motion.div>
                )

                if (isMobile) {
                  if (floater.isCorner) return null
                  return (
                    <div
                      key={`${slide.id}-floater-${fIdx}`}
                      className="absolute"
                      style={{
                        left: `${floater.mobileX}%`,
                        top: `${floater.mobileY}%`,
                        transform: 'translate(-50%, -50%)',
                        zIndex: 25,
                      }}
                    >
                      {floaterContent}
                    </div>
                  )
                }

                return floaterContent
              })}
            </div>

            {/* Layer E: Bottom Content: Centered between dessert and bottom on mobile, elegantly positioned on desktop */}
            <div className="absolute top-[calc(50%+125px)] bottom-2 sm:bottom-4 inset-x-0 z-30 flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-auto md:top-auto md:bottom-7 lg:bottom-9 md:h-auto">
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { y: direction * 40, opacity: 0 }}
                animate={isActive ? { y: 0, opacity: 1 } : { y: -direction * 30, opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl mx-auto space-y-1 sm:space-y-2"
              >
                <h2
                  className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {slide.title}
                </h2>

                <p className="text-xs sm:text-sm md:text-sm lg:text-base text-[#3E2F2C] dark:text-slate-200 font-normal leading-relaxed max-w-sm sm:max-w-md mx-auto line-clamp-2">
                  {slide.description}
                </p>

                <div className="pt-1.5 sm:pt-2.5">
                  <Link
                    to={`/menu/${slide.slug}/`}
                    className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#015de4]"
                  >
                    <Sparkles size={16} className="text-amber-300" />
                    <span>Explore All {slide.title}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Subtle Down Arrow Indicator (Points to next section or bottom content) */}
            <div className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
              <button
                onClick={() => {
                  if (index < MENU_SLIDES.length - 1) {
                    scrollToSection(index + 1, 1)
                  } else {
                    const bottomEl = document.getElementById('menu-bottom-content')
                    if (bottomEl) bottomEl.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="pointer-events-auto p-1 text-[#5A4540] dark:text-slate-300 hover:text-[#015de4] transition-colors focus:outline-none"
                aria-label={index < MENU_SLIDES.length - 1 ? 'Next category section' : 'Scroll to menu details'}
              >
                <ChevronDown size={18} className="animate-bounce" />
              </button>
            </div>
          </section>
        )
      })}
    </div>
  )
}
