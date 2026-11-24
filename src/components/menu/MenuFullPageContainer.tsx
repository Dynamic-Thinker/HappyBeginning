import { useEffect, useRef, useCallback } from 'react'
import MenuFullPageSlide, { MenuCategorySlideData } from './MenuFullPageSlide'

const SLIDES_DATA: MenuCategorySlideData[] = [
  {
    id: 'bowl-cakes',
    slug: 'bowl-cakes',
    title: 'Layered Bowl Cakes',
    tagline: '500 ml Layered Indulgence',
    description: 'Layered 500 ml bowls of soft sponge, rich Belgian ganache, and crunchy toppings.',
    startingPrice: '₹120',
    badge: 'Signature Format',
    image: '/assets/menu/hero_tight/signature_bowl_cake-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_1.png', x: 25, y: 17, rotation: -12, desktopSize: 105, mobileSize: 42, animationType: 'sway', delay: -1.2 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 68, y: 23, rotation: 18, desktopSize: 115, mobileSize: 45, animationType: 'pulse', delay: -2.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 18, y: 51, rotation: 10, desktopSize: 90, mobileSize: 36, animationType: 'spin', delay: -0.8 },
      { src: '/assets/menu/floating/choco_item_11.png', x: 84, y: 48, rotation: -15, desktopSize: 105, mobileSize: 40, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating/berry_item_7.png', x: 67, y: 64, rotation: 22, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -1.7 },
      // Scattered Corner Bokeh (following Blendy spec)
      { src: '/assets/menu/floating/choco_item_16.png', x: 2, y: 70, rotation: -8, desktopSize: 210, mobileSize: 0, animationType: 'sway', delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_17.png', x: 90, y: 7, rotation: 14, desktopSize: 190, mobileSize: 0, animationType: 'pulse', delay: -2.0, blur: 10, isCorner: true },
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
    image: '/assets/menu/hero_tight/triple_addiction-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_2.png', x: 26, y: 16, rotation: -15, desktopSize: 110, mobileSize: 44, animationType: 'pulse', delay: -1.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 69, y: 22, rotation: 20, desktopSize: 115, mobileSize: 42, animationType: 'sway', delay: -2.2 },
      { src: '/assets/menu/floating/berry_item_14.png', x: 17, y: 52, rotation: 8, desktopSize: 85, mobileSize: 34, animationType: 'spin', delay: -3.4 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 85, y: 49, rotation: -22, desktopSize: 105, mobileSize: 40, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating/choco_item_14.png', x: 66, y: 65, rotation: 12, desktopSize: 80, mobileSize: 34, animationType: 'pulse', delay: -0.7 },
      // Scattered Corner Bokeh
      { src: '/assets/menu/floating/choco_item_19.png', x: 2, y: 71, rotation: 15, desktopSize: 205, mobileSize: 0, animationType: 'sway', delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_16.png', x: 89, y: 8, rotation: -10, desktopSize: 185, mobileSize: 0, animationType: 'pulse', delay: -2.7, blur: 10, isCorner: true },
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
    image: '/assets/menu/hero_tight/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    isWaffle: true,
    floaters: [
      { src: '/assets/menu/floating/choco_item_6.png', x: 25, y: 18, rotation: 14, desktopSize: 115, mobileSize: 45, animationType: 'sway', delay: -2.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 67, y: 24, rotation: -18, desktopSize: 100, mobileSize: 40, animationType: 'pulse', delay: -0.9 },
      { src: '/assets/menu/floating/berry_item_8.png', x: 19, y: 50, rotation: -10, desktopSize: 95, mobileSize: 36, animationType: 'spin', delay: -1.4 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 83, y: 47, rotation: 25, desktopSize: 105, mobileSize: 42, animationType: 'sway', delay: -3.0 },
      { src: '/assets/menu/floating/berry_item_9.png', x: 68, y: 64, rotation: -5, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -2.3 },
      // Scattered Corner Bokeh
      { src: '/assets/menu/floating/choco_item_17.png', x: 2, y: 70, rotation: 10, desktopSize: 200, mobileSize: 0, animationType: 'sway', delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_21.png', x: 90, y: 7, rotation: -12, desktopSize: 195, mobileSize: 0, animationType: 'pulse', delay: -2.4, blur: 10, isCorner: true },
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
    image: '/assets/menu/hero_tight/triple_choco_delight-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_11.png', x: 26, y: 17, rotation: -8, desktopSize: 110, mobileSize: 44, animationType: 'pulse', delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 68, y: 22, rotation: 16, desktopSize: 120, mobileSize: 46, animationType: 'sway', delay: -2.8 },
      { src: '/assets/menu/floating/berry_item_12.png', x: 18, y: 52, rotation: 22, desktopSize: 90, mobileSize: 35, animationType: 'spin', delay: -0.6 },
      { src: '/assets/menu/floating/choco_item_1.png', x: 85, y: 49, rotation: -14, desktopSize: 110, mobileSize: 42, animationType: 'sway', delay: -3.2 },
      { src: '/assets/menu/floating/berry_item_10.png', x: 67, y: 65, rotation: 15, desktopSize: 75, mobileSize: 32, animationType: 'pulse', delay: -1.5 },
      // Scattered Corner Bokeh
      { src: '/assets/menu/floating/choco_item_19.png', x: 2, y: 72, rotation: -14, desktopSize: 210, mobileSize: 0, animationType: 'sway', delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 89, y: 8, rotation: 18, desktopSize: 190, mobileSize: 0, animationType: 'pulse', delay: -0.9, blur: 10, isCorner: true },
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
    image: '/assets/menu/hero_tight/kinder_surprise-transparent-bg.png',
    floaters: [
      { src: '/assets/menu/floating/pancake_item_1.png', x: 25, y: 16, rotation: -10, desktopSize: 125, mobileSize: 46, animationType: 'sway', delay: -1.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 69, y: 22, rotation: 15, desktopSize: 100, mobileSize: 40, animationType: 'pulse', delay: -2.3 },
      { src: '/assets/menu/floating/berry_item_6.png', x: 17, y: 51, rotation: -18, desktopSize: 95, mobileSize: 36, animationType: 'spin', delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 84, y: 48, rotation: 12, desktopSize: 90, mobileSize: 36, animationType: 'sway', delay: -3.1 },
      { src: '/assets/menu/floating/berry_item_15.png', x: 68, y: 65, rotation: 20, desktopSize: 72, mobileSize: 32, animationType: 'pulse', delay: -1.8 },
      // Scattered Corner Bokeh
      { src: '/assets/menu/floating/berry_item_29.png', x: 2, y: 70, rotation: 12, desktopSize: 215, mobileSize: 0, animationType: 'sway', delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 89, y: 7, rotation: -16, desktopSize: 195, mobileSize: 0, animationType: 'pulse', delay: -2.5, blur: 10, isCorner: true },
    ],
  },
]

export default function MenuFullPageContainer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isTransitioningRef = useRef(false)

  // Determine current active slide based on window scroll position
  const getCurrentSlideIndex = useCallback((): number => {
    const scrollY = window.scrollY
    const windowH = window.innerHeight || 800
    // Estimate index based on scroll position
    const index = Math.round(scrollY / windowH)
    return Math.max(0, Math.min(index, SLIDES_DATA.length))
  }, [])

  // Smooth scroll to a specific slide or the bottom content
  const scrollToTarget = useCallback((targetIndex: number) => {
    isTransitioningRef.current = true

    if (targetIndex < SLIDES_DATA.length) {
      const el = document.getElementById(`menu-slide-${targetIndex}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      const bottomEl = document.getElementById('menu-bottom-content')
      if (bottomEl) {
        bottomEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    // Lock transitions for 700ms so a single gesture advances exactly one slide
    setTimeout(() => {
      isTransitioningRef.current = false
    }, 700)
  }, [])

  // Wheel listener: Single scroll moves the whole page to the next/prev slide
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioningRef.current) {
        e.preventDefault()
        return
      }

      const currentIdx = getCurrentSlideIndex()

      // If user is inside the slides area
      if (currentIdx < SLIDES_DATA.length) {
        if (Math.abs(e.deltaY) > 20) {
          if (e.deltaY > 0) {
            // Scroll down
            e.preventDefault()
            scrollToTarget(currentIdx + 1)
          } else if (e.deltaY < 0 && currentIdx > 0) {
            // Scroll up
            e.preventDefault()
            scrollToTarget(currentIdx - 1)
          }
        }
      } else {
        // In the bottom section: if at the top of bottom section and scrolling up, scroll back to last slide
        const bottomEl = document.getElementById('menu-bottom-content')
        if (bottomEl && e.deltaY < -25) {
          const rect = bottomEl.getBoundingClientRect()
          if (rect.top >= -20) {
            e.preventDefault()
            scrollToTarget(SLIDES_DATA.length - 1)
          }
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [getCurrentSlideIndex, scrollToTarget])

  // Keyboard navigation: ArrowDown / ArrowUp moves one slide
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioningRef.current) return
      const currentIdx = getCurrentSlideIndex()

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (currentIdx < SLIDES_DATA.length) {
          e.preventDefault()
          scrollToTarget(currentIdx + 1)
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (currentIdx > 0 && currentIdx <= SLIDES_DATA.length) {
          e.preventDefault()
          scrollToTarget(currentIdx - 1)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [getCurrentSlideIndex, scrollToTarget])

  // Touch swipe navigation for mobile screens: A single swipe up/down moves to the next/prev slide
  useEffect(() => {
    let touchStartY = 0
    let touchStartX = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
      touchStartX = e.touches[0].clientX
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioningRef.current) return
      const currentIdx = getCurrentSlideIndex()
      if (currentIdx >= SLIDES_DATA.length) return // let native scroll handle bottom content

      const touchEndY = e.changedTouches[0].clientY
      const touchEndX = e.changedTouches[0].clientX
      const diffY = touchStartY - touchEndY
      const diffX = touchStartX - touchEndX

      // Ensure vertical swipe is dominant and exceeds threshold (40px)
      if (Math.abs(diffY) > 40 && Math.abs(diffY) > Math.abs(diffX) * 1.4) {
        if (diffY > 0) {
          // Swiped up -> next slide
          scrollToTarget(currentIdx + 1)
        } else if (diffY < 0 && currentIdx > 0) {
          // Swiped down -> prev slide
          scrollToTarget(currentIdx - 1)
        }
      }
    }

    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [getCurrentSlideIndex, scrollToTarget])

  return (
    <div
      ref={containerRef}
      className="relative w-full snap-y snap-mandatory"
    >
      {SLIDES_DATA.map((slide, idx) => (
        <MenuFullPageSlide
          key={slide.id}
          slide={slide}
          index={idx}
          total={SLIDES_DATA.length}
        />
      ))}
    </div>
  )
}
