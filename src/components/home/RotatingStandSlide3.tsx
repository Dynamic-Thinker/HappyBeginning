import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'
import { Decoration } from '../DecorativeElements'

interface RotatingStandSlide3Props {
  isActive?: boolean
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

      const cruiseSpeed = 0.0025
      if (Math.abs(velocityRef.current) > cruiseSpeed) {
        velocityRef.current = velocityRef.current * 0.952 + (Math.sign(velocityRef.current) * cruiseSpeed) * 0.048
      } else {
        velocityRef.current = cruiseSpeed
      }

      setRotation(angleRef.current)
    }

    requestRef.current = requestAnimationFrame(animate)
  }, [isActive])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [animate])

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

  // Handle horizontal trackpad scroll inside the stand division
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.stopPropagation()
      angleRef.current += e.deltaX * 0.002
      setRotation(angleRef.current)
    }
  }

  const numCategories = MENU_CATEGORIES.length

  return (
    <section
      ref={sectionRef}
      id="categories-stand"
      onWheel={handleWheel}
      className="relative min-h-[92vh] pt-6 sm:pt-8 pb-12 sm:pb-16 w-full max-w-full flex flex-col justify-between overflow-hidden overflow-x-clip bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#0c1630] dark:to-[#070d1e] select-none hb-decor-stage"
    >
      
      {/* Milky Way Galaxy Atmosphere & Sparkles (Same as Bestsellers Section) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Cosmic Aurora Blurs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-blue-400/12 via-pink-400/10 to-amber-300/12 dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-80 rounded-full bg-blue-400/8 dark:bg-blue-600/8 blur-2xl" />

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

      {/* Top Section Header (Moved cleanly to top with comfortable clearance) */}
      <div className="relative z-20 pt-2 pb-2 px-4 text-center shrink-0">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-1.5">
          <Eye size={13} className="text-[#015de4]" />
          <span>3D Rotating Category Stand</span>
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
        <div className="relative w-full h-full max-w-4xl flex items-center justify-center pointer-events-none">
          {MENU_CATEGORIES.map((cat, index) => {
            const cardAngle = rotation + (index * 2 * Math.PI) / numCategories

            // Radii: aligned both vertically and horizontally to center of base plate; on mobile circumference reduced
            const radiusX = isMobile ? 105 : 220
            const radiusY = isMobile ? 32 : 65

            // 3D positioning
            const x = Math.sin(cardAngle) * radiusX
            // Raised camera perspective by ~25-30 degrees, centered on base plate
            const y = -Math.cos(cardAngle) * radiusY + (isMobile ? 8 : 18)

            const depth = Math.cos(cardAngle) // 1 in front, -1 in back
            const normalizedDepth = (depth + 1) / 2 // 0 to 1

            const scale = 0.72 + normalizedDepth * 0.38 // 0.72 to 1.10
            const opacity = 0.60 + normalizedDepth * 0.40 // 0.60 to 1.0
            const zIndex = Math.round(normalizedDepth * 100) + 10
            
            // Subtle card rotation so it faces the viewer naturally
            const rotateY = -Math.sin(cardAngle) * 22

            return (
              <div
                key={cat.id}
                className="absolute will-change-transform transition-transform duration-75 pointer-events-auto"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale}) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                }}
              >
                {/* Redesigned Luxury Frosted Glass Card with Specular Rim & Galaxy Depth */}
                <div className="relative group/card w-[220px] sm:w-[256px] rounded-3xl p-3.5 sm:p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-2xl border-2 border-white/85 dark:border-white/15 shadow-[0_20px_45px_-8px_rgba(1,93,228,0.2),0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(255,255,255,0.9)] flex flex-col justify-between space-y-3 transition-all duration-300 hover:shadow-[0_28px_60px_-10px_rgba(1,93,228,0.32),0_12px_24px_rgba(0,0,0,0.12)]">
                  
                  {/* Specular Rim Light Top Highlight */}
                  <div className="absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none opacity-80" />

                  {/* Category Image Cover */}
                  <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50/50 to-amber-50/50 dark:from-neutral-800 dark:to-neutral-900 shadow-inner">
                    <img
                      src={cat.coverImage}
                      alt={cat.title}
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-108"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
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
                  <div className="space-y-1 text-left p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl border border-white/90 dark:border-white/15 shadow-sm">
                    <div className="flex items-center justify-between text-[10px] font-bold text-[#015de4] dark:text-[#3b82f6] uppercase tracking-widest">
                      <span>0{index + 1} • Happy Beginning</span>
                    </div>
                    <h3
                      className="font-black text-base sm:text-lg text-[#1E100D] dark:text-white truncate"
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

      {/* Manual Spin Arrows & Slide End Transition Hint */}
      <div className="relative z-20 pb-5 px-4 flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              velocityRef.current = -0.04
            }}
            className="w-8 h-8 rounded-full bg-white/90 dark:bg-neutral-800 text-[#015de4] dark:text-[#3b82f6] border border-blue-200 dark:border-neutral-700 flex items-center justify-center shadow-xs active:scale-95 transition-all"
            aria-label="Spin left"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-[11px] text-[#604E4B] dark:text-slate-300 font-bold uppercase tracking-wider px-2">
            Swipe to Spin
          </span>
          <button
            type="button"
            onClick={() => {
              velocityRef.current = 0.04
            }}
            className="w-8 h-8 rounded-full bg-white/90 dark:bg-neutral-800 text-[#015de4] dark:text-[#3b82f6] border border-blue-200 dark:border-neutral-700 flex items-center justify-center shadow-xs active:scale-95 transition-all"
            aria-label="Spin right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

    </section>
  )
}
