import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { SkeletonImage } from '../Skeleton'

export interface SlideFloater {
  src: string
  x: number // percent 0-100 across screen
  y: number // percent 0-100 down screen
  rotation: number
  desktopSize: number // px
  mobileSize: number // px
  animationType: 'sway' | 'pulse' | 'spin' | 'float'
  delay: number
  blur?: number
  isCorner?: boolean
}

export interface MenuCategorySlideData {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  startingPrice: string
  badge: string
  image: string
  isWaffle?: boolean
  floaters: SlideFloater[]
}

interface MenuFullPageSlideProps {
  slide: MenuCategorySlideData
  index: number
  total: number
}

export default function MenuFullPageSlide({ slide, index }: MenuFullPageSlideProps) {
  // Main dessert food item sizing: maximized in both desktop and mobile view
  // Uses tight-cropped assets so the dessert itself fills 100% of this container
  // Waffle is sized at 0.75x of the bowl cakes to maintain perfect visual balance
  const imageSizeClasses = slide.isWaffle
    ? 'w-[58vw] h-[58vw] max-w-[250px] max-h-[30vh] sm:max-w-[280px] md:w-[320px] md:h-[320px] md:max-h-[36vh] lg:w-[360px] lg:h-[360px]'
    : 'w-[75vw] h-[75vw] max-w-[320px] max-h-[36vh] sm:max-w-[360px] md:w-[420px] md:h-[420px] md:max-h-[44vh] lg:w-[470px] lg:h-[470px]'

  return (
    <section
      id={`menu-slide-${index}`}
      data-slide-index={index}
      className="menu-slide-section relative w-full h-[100dvh] min-h-[640px] max-h-[1080px] snap-start snap-always overflow-hidden select-none"
    >
      {/* 1. Top Zone: Badge ("Starting from" text division) Centered midway between Navbar & Dessert */}
      <div className="absolute top-[12vh] sm:top-[13vh] md:top-[14vh] inset-x-0 flex items-center justify-center z-30 pointer-events-auto px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-blue-200/80 dark:border-blue-900/60 shadow-sm text-xs font-bold text-[#1E100D] dark:text-white">
          <span className="text-[#015de4] dark:text-[#3b82f6] uppercase tracking-wider text-[11px] sm:text-xs font-bold">
            {slide.badge}
          </span>
          <span className="text-slate-300 dark:text-neutral-600">•</span>
          <span className="text-[#604E4B] dark:text-slate-300 text-[11px] sm:text-xs font-semibold">
            Starting from {slide.startingPrice}
          </span>
        </div>
      </div>

      {/* 2. Central Zone: Maximized Main Food Item in Absolute Centre of Screen (X and Y) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none">
        {/* Soft Radial Ambient Floor Shadow */}
        <div
          className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-7 sm:h-11 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(36,20,17,0.34) 0%, rgba(36,20,17,0.06) 55%, transparent 75%)',
            filter: 'blur(10px)',
          }}
        />

        {/* Hero Food Imagery with Skeleton Loader */}
        <div className={`${imageSizeClasses} flex items-center justify-center drop-shadow-[0_22px_40px_rgba(36,20,17,0.20)] dark:drop-shadow-[0_24px_44px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:scale-103`}>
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
      </div>

      {/* 3. Decorative Food Elements: Scattered across full screen per et0KmlEm4c5mOg5UGb4aNOBIe-Q3JynkatONxAY_ttI.md */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {slide.floaters.map((floater, fIdx) => {
          let animClass = 'animate-micro-sway'
          if (floater.animationType === 'pulse') animClass = 'animate-micro-pulse'
          else if (floater.animationType === 'spin') animClass = 'animate-micro-spin'

          return (
            <div
              key={fIdx}
              className={`absolute ${floater.isCorner ? 'hidden md:block' : ''}`}
              style={{
                left: `${floater.x}%`,
                top: `${floater.y}%`,
                transform: `translate(-50%, -50%) rotate(${floater.rotation}deg)`,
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
            </div>
          )
        })}
      </div>

      {/* 4. Bottom Content:
          - In MOBILE view: Centered between the dessert image base and the bottom of the mobile screen
          - In DESKTOP view: Positioned cleanly near bottom with comfortable padding, never cut off
      */}
      <div className="absolute top-[calc(50%+125px)] bottom-2 sm:bottom-4 inset-x-0 z-30 flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-auto md:top-auto md:bottom-6 lg:bottom-8 md:h-auto">
        <div className="max-w-xl mx-auto space-y-1 sm:space-y-2">
          {/* Title */}
          <h2
            className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {slide.title}
          </h2>

          {/* Rephrased Caption (Concise, no truncation, fits in 1-2 lines) */}
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-[#3E2F2C] dark:text-slate-200 font-normal leading-relaxed max-w-sm sm:max-w-md mx-auto line-clamp-2">
            {slide.description}
          </p>

          {/* Explore Button (Clean: no price in parentheses, fully visible on all viewports) */}
          <div className="pt-1.5 sm:pt-2.5">
            <Link
              to={`/menu/${slide.slug}/`}
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all touch-manipulation"
            >
              <Sparkles size={16} className="text-amber-300" />
              <span>Explore All {slide.title}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
