import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from '../../hooks/useLenis'

gsap.registerPlugin(ScrollTrigger)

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
    desktopSize: number // px
    mobileSize: number // px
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
    description: 'A generous 500 ml bowl of soft cake sponge, rich Belgian ganache, whipped creams, and crunchy biscuits — made to be eaten with a spoon.',
    startingPrice: '₹120',
    badge: 'Signature Format',
    image: '/assets/best_seller/signature_bowl_cake-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_1.png', x: 18, y: 22, desktopSize: 100, mobileSize: 38, rotation: -12, duration: 4.2, delay: -1.2 },
      { src: '/assets/menu/floating/choco_item_6.png', x: 80, y: 20, desktopSize: 110, mobileSize: 42, rotation: 18, duration: 3.8, delay: -2.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 14, y: 55, desktopSize: 85, mobileSize: 34, rotation: 10, duration: 4.6, delay: -0.8 },
      { src: '/assets/menu/floating/choco_item_11.png', x: 82, y: 56, desktopSize: 100, mobileSize: 40, rotation: -15, duration: 4.0, delay: -3.1 },
      // Corner bokeh elements (desktop only)
      { src: '/assets/menu/floating/choco_item_16.png', x: 4, y: 78, desktopSize: 180, mobileSize: 0, rotation: -8, duration: 5.2, delay: -0.5, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/choco_item_17.png', x: 88, y: 12, desktopSize: 170, mobileSize: 0, rotation: 14, duration: 4.8, delay: -2.0, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'choco-laban',
    slug: 'choco-laban',
    title: 'Choco Laban Bowls',
    tagline: 'Velvety Cream & Roasted Kunafa',
    description: 'The viral dessert sensation: velvety cream, soft cake, melted chocolate, and roasted crunchy kunafa layers in one lavish bowl.',
    startingPrice: '₹199',
    badge: 'Trending & Viral',
    image: '/assets/best_seller/triple_addiction-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_2.png', x: 16, y: 24, desktopSize: 105, mobileSize: 38, rotation: -15, duration: 4.4, delay: -1.0 },
      { src: '/assets/menu/floating/choco_item_9.png', x: 82, y: 22, desktopSize: 110, mobileSize: 40, rotation: 20, duration: 3.9, delay: -2.2 },
      { src: '/assets/menu/floating/berry_item_14.png', x: 12, y: 58, desktopSize: 80, mobileSize: 32, rotation: 8, duration: 4.1, delay: -3.4 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 84, y: 54, desktopSize: 100, mobileSize: 38, rotation: -22, duration: 4.7, delay: -1.5 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_19.png', x: 5, y: 76, desktopSize: 185, mobileSize: 0, rotation: 15, duration: 5.0, delay: -1.8, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/choco_item_16.png', x: 87, y: 14, desktopSize: 175, mobileSize: 0, rotation: -10, duration: 4.5, delay: -2.7, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'waffles',
    slug: 'waffles',
    title: 'Chocolate Loaded Waffles',
    tagline: 'Freshly Baked Belgian Pockets',
    description: 'Crisp exterior, warm fluffy pockets inside, drenched in warm Belgian chocolate, Nutella, Lotus Biscoff, or pistachio cream.',
    startingPrice: '₹89',
    badge: 'Freshly Baked',
    image: '/assets/best_seller/Chocolate_drizzle_on_waffle_63cd2831-transparent.png',
    isWaffle: true,
    floaters: [
      { src: '/assets/menu/floating/choco_item_6.png', x: 18, y: 22, desktopSize: 110, mobileSize: 40, rotation: 14, duration: 4.1, delay: -2.1 },
      { src: '/assets/menu/floating/choco_item_7.png', x: 80, y: 24, desktopSize: 95, mobileSize: 36, rotation: -18, duration: 4.5, delay: -0.9 },
      { src: '/assets/menu/floating/berry_item_8.png', x: 15, y: 54, desktopSize: 90, mobileSize: 35, rotation: -10, duration: 3.7, delay: -1.4 },
      { src: '/assets/menu/floating/choco_item_12.png', x: 83, y: 58, desktopSize: 100, mobileSize: 38, rotation: 25, duration: 4.3, delay: -3.0 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_17.png', x: 4, y: 77, desktopSize: 180, mobileSize: 0, rotation: 10, duration: 5.1, delay: -1.1, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_21.png', x: 88, y: 10, desktopSize: 180, mobileSize: 0, rotation: -12, duration: 4.6, delay: -2.4, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'truffle-delight',
    slug: 'truffle-delight-brownie-cups',
    title: 'Truffle Delight Cups',
    tagline: 'Fudgy Layered Brownie Cups',
    description: 'Fudgy artisanal brownies layered with Belgian ganache, cookie butter, Nutella, and chocolate crisps, served in ready-to-spoon dessert cups.',
    startingPrice: '₹159',
    badge: 'Chocolate Heaven',
    image: '/assets/best_seller/triple_choco_delight-transparent.png',
    floaters: [
      { src: '/assets/menu/floating/choco_item_11.png', x: 17, y: 22, desktopSize: 105, mobileSize: 38, rotation: -8, duration: 4.0, delay: -1.7 },
      { src: '/assets/menu/floating/choco_item_13.png', x: 81, y: 20, desktopSize: 110, mobileSize: 42, rotation: 16, duration: 4.4, delay: -2.8 },
      { src: '/assets/menu/floating/berry_item_12.png', x: 13, y: 56, desktopSize: 85, mobileSize: 32, rotation: 22, duration: 3.6, delay: -0.6 },
      { src: '/assets/menu/floating/choco_item_1.png', x: 84, y: 55, desktopSize: 105, mobileSize: 40, rotation: -14, duration: 4.2, delay: -3.2 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/choco_item_19.png', x: 4, y: 78, desktopSize: 185, mobileSize: 0, rotation: -14, duration: 5.3, delay: -2.2, blur: 8, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 87, y: 12, desktopSize: 175, mobileSize: 0, rotation: 18, duration: 4.7, delay: -0.9, blur: 10, isCorner: true },
    ],
  },
  {
    id: 'stick-waffles',
    slug: 'stick-waffles-mini-pancakes',
    title: 'Mini Pancakes & Stick Waffles',
    tagline: 'Fluffy Bite-Sized Street Delights',
    description: 'Single-serve waffles on sticks and 8 or 12-piece fluffy bite-sized mini pancakes with decadent chocolate drizzles.',
    startingPrice: '₹49',
    badge: 'Street Style & Shareable',
    image: '/assets/best_seller/kinder_surprise-transparent-bg.png',
    floaters: [
      { src: '/assets/menu/floating/pancake_item_1.png', x: 16, y: 22, desktopSize: 115, mobileSize: 42, rotation: -10, duration: 4.3, delay: -1.5 },
      { src: '/assets/menu/floating/berry_item_4.png', x: 82, y: 20, desktopSize: 95, mobileSize: 36, rotation: 15, duration: 3.9, delay: -2.3 },
      { src: '/assets/menu/floating/berry_item_6.png', x: 14, y: 56, desktopSize: 90, mobileSize: 34, rotation: -18, duration: 4.5, delay: -0.7 },
      { src: '/assets/menu/floating/choco_item_4.png', x: 85, y: 54, desktopSize: 85, mobileSize: 32, rotation: 12, duration: 3.7, delay: -3.1 },
      // Corner bokeh elements
      { src: '/assets/menu/floating/berry_item_29.png', x: 4, y: 76, desktopSize: 190, mobileSize: 0, rotation: 12, duration: 5.2, delay: -1.0, blur: 9, isCorner: true },
      { src: '/assets/menu/floating/berry_item_28.png', x: 86, y: 10, desktopSize: 180, mobileSize: 0, rotation: -16, duration: 4.8, delay: -2.5, blur: 10, isCorner: true },
    ],
  },
]

export default function MenuVerticalSlider() {
  const containerRef = useRef<HTMLDivElement>(null)
  const slidesRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !containerRef.current) return

    // Connect Lenis smooth scroll with GSAP ScrollTrigger
    const lenis = getLenis()
    const handleLenisScroll = () => ScrollTrigger.update()
    if (lenis) {
      lenis.on('scroll', handleLenisScroll)
    }

    const ctx = gsap.context(() => {
      const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[]
      if (slides.length < 2) return

      // Master Vertical Scroll Timeline with Pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${(slides.length - 1) * 115}%`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Set initial positions: first slide visible, subsequent slides staged below
      slides.forEach((slide, i) => {
        if (i > 0) {
          gsap.set(slide, {
            yPercent: 100,
            opacity: 0,
            scale: 0.96,
            zIndex: 10 + i,
            pointerEvents: 'none',
          })
        } else {
          gsap.set(slide, {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            zIndex: 10,
            pointerEvents: 'auto',
          })
        }
      })

      // Vertical Slide Transitions (controlled purely by user vertical scroll, no autoplay)
      slides.forEach((slide, i) => {
        if (i < slides.length - 1) {
          const nextSlide = slides[i + 1]

          // Outgoing slide moves upward and fades smoothly
          tl.to(
            slide,
            {
              yPercent: -25,
              opacity: 0,
              scale: 0.94,
              pointerEvents: 'none',
              ease: 'power2.inOut',
              duration: 1,
            },
            i
          )

          // Incoming slide moves in from bottom and settles into center
          tl.to(
            nextSlide,
            {
              yPercent: 0,
              opacity: 1,
              scale: 1,
              pointerEvents: 'auto',
              ease: 'power2.inOut',
              duration: 1,
            },
            i
          )
        }
      })
    }, containerRef)

    return () => {
      if (lenis) {
        lenis.off('scroll', handleLenisScroll)
      }
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[620px] overflow-hidden select-none"
    >
      {MENU_SLIDES.map((slide, idx) => {
        // Main food item sizing: increased for bowls/cups/pancakes, maintained for waffle
        const imgSizeClass = slide.isWaffle
          ? 'w-[64vw] h-[64vw] sm:w-[320px] sm:h-[320px] md:w-[370px] md:h-[370px] lg:w-[410px] lg:h-[410px]'
          : 'w-[78vw] h-[78vw] sm:w-[410px] sm:h-[410px] md:w-[470px] md:h-[470px] lg:w-[530px] lg:h-[530px]'

        return (
          <div
            key={slide.id}
            ref={(el) => {
              slidesRef.current[idx] = el
            }}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center"
          >
            {/* Slide Container: Uses default website background, perfectly filling the full viewport */}
            <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto py-2 sm:py-6">
              
              {/* Category Badge & Starting Price Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 shadow-xs text-xs font-bold mb-1 sm:mb-2">
                <span className="text-[#015de4] dark:text-[#3b82f6] uppercase tracking-wider text-[11px] sm:text-xs">
                  {slide.badge}
                </span>
                <span className="text-slate-300 dark:text-neutral-600">•</span>
                <span className="text-[#604E4B] dark:text-slate-300 text-[11px] sm:text-xs">
                  Starting from {slide.startingPrice}
                </span>
              </div>

              {/* 1. Main Central Food Item with Ambient Floor Shadow */}
              <div className="relative group cursor-pointer my-1 sm:my-3 flex items-center justify-center">
                {/* Floor Shadow: physical soft radial blur directly under the base */}
                <div
                  className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 sm:h-12 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(36,20,17,0.35) 0%, rgba(36,20,17,0.08) 55%, transparent 75%)',
                    filter: 'blur(10px)',
                  }}
                />

                <div className={`${imgSizeClass} flex items-center justify-center drop-shadow-[0_24px_44px_rgba(36,20,17,0.18)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.5)] group-hover:scale-103 transition-transform duration-500 ease-out`}>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                    }}
                  />
                </div>
              </div>

              {/* 2. Floating Decorative Food Elements (Minimized on Mobile) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {slide.floaters.map((floater, fIdx) => (
                  <div
                    key={fIdx}
                    className={`absolute ${floater.isCorner ? 'hidden md:block' : ''}`}
                    style={{
                      left: `${floater.x}%`,
                      top: `${floater.y}%`,
                      transform: `translate(-50%, -50%) rotate(${floater.rotation}deg)`,
                      filter: floater.blur ? `blur(${floater.blur}px)` : 'drop-shadow(0 10px 20px rgba(36,20,17,0.15))',
                      zIndex: floater.isCorner ? 5 : 12,
                    }}
                  >
                    <img
                      src={floater.src}
                      alt=""
                      draggable={false}
                      className="object-contain pointer-events-none w-[34px] h-[34px] sm:w-[48px] sm:h-[48px] md:w-[65px] md:h-[65px] lg:w-[85px] lg:h-[85px]"
                      style={{
                        animation: `hb-float ${floater.duration}s ease-in-out infinite alternate`,
                        animationDelay: `${floater.delay}s`,
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* 3. Title & Description: Placed BELOW the Picture */}
              <div className="space-y-1 sm:space-y-2 max-w-xl mx-auto px-2 mt-1 sm:mt-2">
                <h2
                  className="text-2xl sm:text-4xl md:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {slide.title}
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed max-w-md sm:max-w-lg mx-auto line-clamp-2">
                  {slide.description}
                </p>
              </div>

              {/* 4. Direct CTA Button: ONLY the clean button, no side arrows or extra text */}
              <div className="pt-3 sm:pt-4">
                <Link
                  to={`/menu/${slide.slug}/`}
                  className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation"
                >
                  <Sparkles size={16} className="text-amber-300" />
                  <span>Explore All {slide.title}</span>
                  <span className="text-[11px] font-semibold text-blue-200">
                    ({slide.startingPrice})
                  </span>
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Subtle Slide Indicator */}
              <div className="text-[10px] sm:text-[11px] font-bold text-[#604E4B] dark:text-slate-400 tracking-widest uppercase pt-2 sm:pt-3">
                0{idx + 1} / 0{MENU_SLIDES.length} • Scroll to Explore ↓
              </div>

            </div>
          </div>
        )
      })}
    </div>
  )
}
