import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'
import { Decoration } from '../DecorativeElements'
import { SkeletonImage } from '../Skeleton'

interface RotatingStandSlide3Props {
  isActive?: boolean
}

interface ScatteredItem {
  src: string
  desktop: { left?: string; right?: string; top?: string; bottom?: string; width: string; rotate: string }
  mobile: { left?: string; right?: string; top?: string; bottom?: string; width: string; rotate: string }
}

// Category-specific scattered food decorations placed OUTSIDE the 3D spinner
const CATEGORY_SCATTERED_ELEMENTS: Record<string, ScatteredItem[]> = {
  'bowl-cakes': [
    {
      src: '/assets/menu/floating/bowl_cake_item_1.png',
      desktop: { left: '5%', top: '24%', width: '78px', rotate: '-12deg' },
      mobile: { left: '8%', top: '21%', width: '46px', rotate: '-10deg' },
    },
    {
      src: '/assets/menu/floating/bowl_cake_item_3.png',
      desktop: { right: '6%', top: '44%', width: '84px', rotate: '15deg' },
      mobile: { right: '10%', bottom: '6%', width: '50px', rotate: '14deg' },
    },
    {
      src: '/assets/menu/floating/bowl_cake_item_14.png',
      desktop: { left: '10%', bottom: '16%', width: '66px', rotate: '8deg' },
      mobile: { left: '14%', bottom: '5%', width: '42px', rotate: '6deg' },
    },
  ],
  'choco-laban': [
    {
      src: '/assets/menu/floating/choco_laban_item_1.png',
      desktop: { left: '7%', top: '36%', width: '82px', rotate: '10deg' },
      mobile: { right: '10%', top: '20%', width: '48px', rotate: '12deg' },
    },
    {
      src: '/assets/menu/floating/choco_laban_item_4.png',
      desktop: { right: '8%', top: '24%', width: '76px', rotate: '-14deg' },
      mobile: { left: '10%', bottom: '7%', width: '46px', rotate: '-8deg' },
    },
    {
      src: '/assets/menu/floating/choco_laban_item_14.png',
      desktop: { right: '12%', bottom: '18%', width: '68px', rotate: '12deg' },
      mobile: { right: '8%', bottom: '8%', width: '44px', rotate: '10deg' },
    },
  ],
  'truffle-delight': [
    {
      src: '/assets/menu/floating/truffle_item_1.png',
      desktop: { left: '4%', top: '28%', width: '72px', rotate: '-15deg' },
      mobile: { left: '12%', top: '22%', width: '46px', rotate: '-12deg' },
    },
    {
      src: '/assets/menu/floating/truffle_item_3.png',
      desktop: { right: '5%', top: '38%', width: '78px', rotate: '10deg' },
      mobile: { right: '14%', bottom: '9%', width: '50px', rotate: '15deg' },
    },
    {
      src: '/assets/menu/floating/truffle_item_4.png',
      desktop: { left: '9%', bottom: '22%', width: '64px', rotate: '-8deg' },
      mobile: { right: '18%', top: '21%', width: '42px', rotate: '-6deg' },
    },
  ],
  'waffles': [
    {
      src: '/assets/menu/floating/waffle_item_1.png',
      desktop: { left: '8%', top: '18%', width: '86px', rotate: '14deg' },
      mobile: { left: '8%', top: '21%', width: '50px', rotate: '15deg' },
    },
    {
      src: '/assets/menu/floating/waffle_item_3.png',
      desktop: { right: '7%', top: '50%', width: '82px', rotate: '-10deg' },
      mobile: { right: '10%', bottom: '6%', width: '48px', rotate: '-10deg' },
    },
    {
      src: '/assets/menu/floating/waffle_item_15.png',
      desktop: { right: '14%', bottom: '24%', width: '70px', rotate: '18deg' },
      mobile: { left: '12%', bottom: '6%', width: '46px', rotate: '12deg' },
    },
  ],
  'stick-waffles': [
    {
      src: '/assets/menu/floating/pancake_item_1.png',
      desktop: { left: '6%', top: '42%', width: '80px', rotate: '-8deg' },
      mobile: { right: '10%', top: '21%', width: '46px', rotate: '-8deg' },
    },
    {
      src: '/assets/menu/floating/stick_waffle_item_1.png',
      desktop: { right: '9%', top: '20%', width: '82px', rotate: '16deg' },
      mobile: { left: '14%', bottom: '8%', width: '50px', rotate: '12deg' },
    },
    {
      src: '/assets/menu/floating/pancake_item_12.png',
      desktop: { left: '11%', bottom: '18%', width: '64px', rotate: '-12deg' },
      mobile: { right: '16%', bottom: '5%', width: '44px', rotate: '-10deg' },
    },
  ],
}

// Generate static stars for the milkyway galaxy backdrop
const GALAXY_STARS = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  x: (i * 41) % 100,
  y: (i * 27) % 100,
  size: (i % 3) + 1.5,
  opacity: 0.3 + ((i % 5) * 0.14),
  duration: 2 + (i % 4),
}))

export default function RotatingStandSlide3({ isActive = true }: RotatingStandSlide3Props) {
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 640 : false))

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  const angleRef = useRef(0)
  const velocityRef = useRef(0.0028) // Slow cruising speed
  const isDraggingRef = useRef(false)
  const lastXRef = useRef(0)
  const lastTimeRef = useRef(0)
  const requestRef = useRef<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInViewRef = useRef(true)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      isInViewRef.current = entry.isIntersecting
    }, { threshold: 0.05 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Continuous animation loop with friction deceleration to cruising speed
  const animate = useCallback(() => {
    if (isInViewRef.current && !isDraggingRef.current && isActive) {
      angleRef.current += velocityRef.current

      // Slightly faster cruising speed on mobile as requested
      const cruiseSpeed = isMobile ? 0.0042 : 0.0025
      if (Math.abs(velocityRef.current) > cruiseSpeed) {
        velocityRef.current = velocityRef.current * 0.952 + (Math.sign(velocityRef.current) * cruiseSpeed) * 0.048
      } else {
        velocityRef.current = cruiseSpeed
      }

      setRotation(angleRef.current)
    }

    requestRef.current = requestAnimationFrame(animate)
  }, [isActive, isMobile])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [animate])

  // Native non-passive wheel listener preventing trackpad horizontal swipes from navigating browser history
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleNativeWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault()
        e.stopPropagation()
        angleRef.current += e.deltaX * 0.003
        setRotation(angleRef.current)
      }
    }

    section.addEventListener('wheel', handleNativeWheel, { passive: false })
    return () => section.removeEventListener('wheel', handleNativeWheel)
  }, [])

  // Horizontal Pointer / Touch handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true
    setIsDragging(true)
    lastXRef.current = e.clientX
    lastTimeRef.current = performance.now()
    velocityRef.current = 0
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    const now = performance.now()
    const deltaX = e.clientX - lastXRef.current
    const dt = Math.max(now - lastTimeRef.current, 1)

    // Sensitivity (angle increases on drag right so front cards move right with user swipe)
    const angleDelta = deltaX * 0.0055
    angleRef.current += angleDelta
    setRotation(angleRef.current)

    // Instantaneous velocity matching drag direction
    const instantV = angleDelta / (dt / 16.67)
    velocityRef.current = instantV * 0.7

    lastXRef.current = e.clientX
    lastTimeRef.current = now
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setIsDragging(false)
    try {
      ;(e.target as HTMLElement).releasePointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }
    // Clamp velocity
    velocityRef.current = Math.max(Math.min(velocityRef.current, 0.055), -0.055)
  }

  const numCategories = MENU_CATEGORIES.length

  return (
    <section
      ref={sectionRef}
      id="categories-stand"
      className="relative min-h-[92vh] pt-6 sm:pt-8 pb-12 sm:pb-16 w-full max-w-full flex flex-col justify-between overflow-hidden overflow-x-clip bg-[radial-gradient(ellipse_at_12%_34%,rgba(255,182,200,0.30),transparent_43%),radial-gradient(ellipse_at_88%_66%,rgba(1,93,228,0.14),transparent_46%),linear-gradient(120deg,#FFF8ED_0%,#F8F5FF_52%,#E8F1FF_100%)] dark:bg-gradient-to-b dark:from-[#070d1e] dark:via-[#0c1630] dark:to-[#070d1e] select-none hb-decor-stage"
    >
      
      {/* Milky Way Galaxy Atmosphere & Sparkles (Same as Bestsellers Section) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Cosmic Aurora Blurs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,215,106,0.20)_0%,rgba(255,182,200,0.16)_38%,rgba(232,241,255,0.10)_68%,transparent_76%)] dark:bg-gradient-to-tr dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-80 rounded-full bg-[#015DE4]/[0.07] dark:bg-blue-600/8 blur-2xl" />

        {/* Twinkling Galaxy Stars */}
        {GALAXY_STARS.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white dark:bg-amber-100 shadow-[0_0_8px_rgba(255,255,255,0.85)] animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}

        {/* Floating Sparkle Icons */}
        <div className="absolute top-16 right-10 text-amber-400/60 animate-bounce" style={{ animationDuration: '3.6s' }}>
          <Sparkles size={20} />
        </div>
        <div className="absolute bottom-24 left-8 text-pink-400/60 animate-bounce" style={{ animationDuration: '4.2s' }}>
          <Sparkles size={18} />
        </div>

        {/* SVG Doodle Accents from AGENT-INSTRUCTIONS.md */}
        <Decoration name="doodle-sparkle" className="hb-doodle-medium hb-hide-mobile pointer-events-none" style={{ left: '6%', top: '16%' }} />
        <Decoration name="doodle-heart-blue" className="hb-doodle-small hb-hide-mobile pointer-events-none" style={{ right: '8%', bottom: '20%' }} />
      </div>

      {/* Scattered Category-Specific Food Elements Placed OUTSIDE the 3D Spinner */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-15">
        {MENU_CATEGORIES.map((cat, catIdx) => {
          const cardAngle = rotation + (catIdx * 2 * Math.PI) / numCategories
          const depth = Math.cos(cardAngle) // 1 at front peak, -1 at back
          // Opacity fades smoothly as card moves away from front peak
          const alpha = Math.max(0, (depth - 0.28) / 0.72)
          if (alpha <= 0.001) return null

          const items = CATEGORY_SCATTERED_ELEMENTS[cat.id] || []
          // Subtle parallax drift based on rotation angle to give matching 3D atmosphere
          const parallaxX = Math.sin(cardAngle) * (isMobile ? 10 : 20)
          const parallaxY = -Math.cos(cardAngle) * (isMobile ? 5 : 10)

          return (
            <div key={`scattered-${cat.id}`} className="contents">
              {items.map((item, itemIdx) => {
                const pos = isMobile ? item.mobile : item.desktop
                return (
                  <div
                    key={`${cat.id}-item-${itemIdx}`}
                    className="absolute pointer-events-none transition-opacity duration-200 will-change-transform"
                    style={{
                      left: pos.left,
                      right: pos.right,
                      top: pos.top,
                      bottom: pos.bottom,
                      width: pos.width,
                      opacity: alpha,
                      transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) rotate(${pos.rotate})`,
                    }}
                  >
                    <SkeletonImage
                      src={item.src}
                      alt=""
                      draggable={false}
                      containerClassName="w-full h-auto"
                      className="w-full h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
                    />
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      {/* Top Section Header (Moved cleanly to top with comfortable clearance) */}
      <div className="relative z-20 pt-2 pb-2 px-4 text-center shrink-0">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-1.5">
          <Sparkles size={13} className="text-[#015de4]" />
          <span>Handcrafted Dessert Collections</span>
        </div>
        <h2
          className="text-2xl sm:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Explore by Category
        </h2>
      </div>

      {/* 3D Rotating Eyewear Stand Division - Shifted down to provide generous whitespace separation from title */}
      <div
        className="relative z-10 flex-1 w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y mt-8 sm:mt-14 mb-2"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Center Stand Pillar & Circular Base Pedestal - Concentric and centered in middle of both X and Y axes */}
        <div
          className="absolute w-[300px] sm:w-[440px] lg:w-[580px] h-[160px] sm:h-[220px] lg:h-[260px] rounded-[100%] border-4 border-white/80 dark:border-white/10 bg-white/40 dark:bg-neutral-800/40 backdrop-blur-md shadow-[0_24px_50px_rgba(1,93,228,0.1)] pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotateX(-15deg)',
          }}
        >
          <div className="absolute inset-4 rounded-[100%] border border-blue-200/50 dark:border-blue-900/40" />
        </div>

        {/* 5 Rotating Category Cards - Perfectly concentric with the base plate */}
        <div
          className="relative w-full h-full max-w-4xl flex items-center justify-center pointer-events-none"
          style={{ perspective: '1100px', transformStyle: 'preserve-3d' }}
        >
          {MENU_CATEGORIES.map((cat, index) => {
            const cardAngle = rotation + (index * 2 * Math.PI) / numCategories

            // Radii: slightly expanded on mobile so cards do not collide or pop
            const radiusX = isMobile ? 124 : 225
            const radiusY = isMobile ? 36 : 68

            // 3D positioning
            const x = Math.sin(cardAngle) * radiusX
            const y = -Math.cos(cardAngle) * radiusY + (isMobile ? 8 : 18)

            const depth = Math.cos(cardAngle) // 1 in front, -1 in back
            const normalizedDepth = (depth + 1) / 2 // 0 to 1

            const scale = 0.72 + normalizedDepth * 0.38 // 0.72 to 1.10
            const opacity = 0.58 + normalizedDepth * 0.42 // 0.58 to 1.0
            const zIndex = Math.floor(normalizedDepth * 100) + 10
            
            // True 3D Z translation and gentle Y rotation avoiding halfway occlusion glitch
            const rotateY = -Math.sin(cardAngle) * (isMobile ? 12 : 16)
            const rotateZ = Math.sin(cardAngle) * (isMobile ? 1.5 : 2.5)
            const zTranslate = depth * (isMobile ? 55 : 120)

            return (
              <div
                key={cat.id}
                className="absolute will-change-transform pointer-events-auto"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${zTranslate}px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                  zIndex,
                  opacity,
                }}
              >
                {/* Redesigned Luxury Frosted Glass Card with Specular Rim & Galaxy Depth */}
                <div className="relative group/card w-[208px] sm:w-[256px] rounded-3xl p-3 sm:p-4 border border-white/90 dark:border-white/15 backdrop-blur-2xl flex flex-col justify-between space-y-3 transition-all duration-300 hover:shadow-[0_28px_60px_-10px_rgba(1,93,228,0.24),0_12px_24px_rgba(84,51,33,0.10)]"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.78) 48%, rgba(255,248,237,0.84) 100%)',
                    backdropFilter: 'blur(22px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(22px) saturate(160%)',
                    boxShadow: '0 20px 48px -10px rgba(35,65,110,0.16), 0 6px 18px rgba(1,93,228,0.08), inset 0 1px 2px rgba(255,255,255,0.96)',
                  }}>
                  
                  {/* Specular Rim Light Top Highlight */}
                  <div className="absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none opacity-95" />

                  {/* Category Image Cover with Skeleton Loader */}
                  <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFF8ED]/80 via-[#FFFDFB]/80 to-[#E8F1FF]/75 dark:from-neutral-800 dark:to-neutral-900 shadow-inner">
                    <SkeletonImage
                      src={cat.coverImage}
                      alt={cat.title}
                      draggable={false}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-108"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                      }}
                    />
                    
                    {/* Dark gradient vignette at bottom so price tag pops */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />

                    {/* Category Badge */}
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#015de4] to-[#2563eb] text-white text-[9px] font-black uppercase tracking-wider shadow-md shadow-blue-900/30">
                      {cat.badge}
                    </div>

                    {/* Price Tag with Frosted Glass */}
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-neutral-950/90 backdrop-blur-md text-[10px] font-black text-[#1E100D] dark:text-white shadow-md border border-white/70 dark:border-neutral-700">
                      {cat.startingPrice}
                    </div>
                  </div>

                  {/* Title & Tagline with Dedicated Frosted Glass Blur Background */}
                  <div className="space-y-1 text-left p-2.5 sm:p-3 rounded-2xl bg-[linear-gradient(145deg,rgba(255,255,255,0.90),rgba(255,248,237,0.76))] dark:bg-neutral-900/95 backdrop-blur-xl border border-white/90 dark:border-white/15 shadow-[0_5px_16px_rgba(35,65,110,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <h3
                      className="font-black text-base sm:text-lg text-[#1E100D] dark:text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-[#3E2F2C] dark:text-slate-200 line-clamp-2 leading-relaxed font-normal">
                      {cat.tagline}
                    </p>
                  </div>

                  {/* Explore Action Button */}
                  <Link
                    to={`/menu/${cat.slug}/`}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#015de4] via-[#1264e8] to-[#015de4] hover:brightness-110 text-white text-xs font-black shadow-md shadow-blue-500/25 active:scale-[0.97] transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>View Flavours</span>
                    <ArrowRight size={13} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>

                </div>
              </div>
            )
          })}
        </div>
      </div>

    </section>
  )
}
