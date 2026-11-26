import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'
import { getLenis } from '../../hooks/useLenis'
import { SkeletonImage } from '../Skeleton'

gsap.registerPlugin(ScrollTrigger)

export default function MenuZoomStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const slidesRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !containerRef.current) return

    // Connect Lenis with GSAP ScrollTrigger if active
    const lenis = getLenis()
    const handleLenisScroll = () => ScrollTrigger.update()
    if (lenis) {
      lenis.on('scroll', handleLenisScroll)
    }

    const ctx = gsap.context(() => {
      const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[]
      if (slides.length < 2) return

      // Master Zoom-Stack Timeline with ScrollTrigger Pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${(slides.length - 1) * 110}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Set initial positions for incoming slides (layered via z-index)
      slides.forEach((slide, i) => {
        if (i > 0) {
          gsap.set(slide, {
            yPercent: 100,
            scale: 1.06,
            opacity: 0.1,
            zIndex: 10 + i,
          })
        } else {
          gsap.set(slide, {
            yPercent: 0,
            scale: 1,
            opacity: 1,
            zIndex: 10,
          })
        }
      })

      // Build chained zoom-stack transitions
      slides.forEach((slide, i) => {
        if (i < slides.length - 1) {
          const nextSlide = slides[i + 1]

          // Outgoing slide zooms back & slightly shrinks
          tl.to(
            slide,
            {
              scale: 0.84,
              yPercent: -4,
              opacity: 0.55,
              borderRadius: '28px',
              ease: 'power1.inOut',
              duration: 1,
            },
            i
          )

          // Incoming slide moves forward & settles
          tl.to(
            nextSlide,
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              ease: 'power1.inOut',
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
      className="relative w-full h-screen overflow-hidden select-none"
    >
      {MENU_CATEGORIES.map((cat, idx) => (
        <div
          key={cat.id}
          ref={(el) => {
            slidesRef.current[idx] = el
          }}
          className="menu-zoom-slide absolute inset-0 w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center"
        >
          {/* Transparent full-screen slide presentation - NO card box */}
          <div className="max-w-3xl mx-auto flex flex-col items-center justify-center space-y-4 sm:space-y-6">
            
            {/* Category Badge & Starting Price Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 shadow-sm text-xs font-bold">
              <span className="text-[#015de4] dark:text-[#3b82f6] uppercase tracking-wider">
                {cat.badge}
              </span>
              <span className="text-slate-300 dark:text-neutral-600">•</span>
              <span className="text-[#604E4B] dark:text-slate-300">
                Starting from {cat.startingPrice}
              </span>
            </div>

            {/* Central High-Res Dessert Image (No card box, pure visual focal point) */}
            <div className="relative group cursor-pointer my-2 sm:my-4">
              {/* Soft Radial Ambient Shadow */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-10 rounded-full bg-black/25 dark:bg-black/50 blur-xl pointer-events-none" />

              <div className="w-56 h-56 sm:w-72 sm:h-72 md:w-88 md:h-88 lg:w-96 lg:h-96 flex items-center justify-center drop-shadow-[0_24px_48px_rgba(0,0,0,0.22)] group-hover:scale-106 transition-transform duration-500 ease-out">
                <SkeletonImage
                  src={cat.coverImage}
                  alt={cat.title}
                  draggable={false}
                  containerClassName="w-full h-full flex items-center justify-center"
                  className="w-full h-full object-contain pointer-events-none"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                  }}
                />
              </div>
            </div>

            {/* Category Title & Description */}
            <div className="space-y-2.5 max-w-xl mx-auto">
              <h2
                className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {cat.title}
              </h2>
              <p className="text-xs sm:text-base text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed">
                {cat.description}
              </p>
            </div>

            {/* Direct CTA Button */}
            <div className="pt-2">
              <Link
                to={`/menu/${cat.slug}/`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation"
              >
                <Sparkles size={16} className="text-amber-300" />
                <span>Explore All {cat.title}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Slide Index Counter */}
            <div className="text-[11px] font-bold text-[#604E4B] dark:text-slate-400 tracking-widest uppercase pt-2">
              Slide 0{idx + 1} of 0{MENU_CATEGORIES.length} • Scroll to Continue ↓
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}
