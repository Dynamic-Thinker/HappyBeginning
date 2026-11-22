import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, ChevronRight, ChevronLeft } from 'lucide-react'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'

interface RotatingStandSlide3Props {
  isActive?: boolean
}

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

  // Continuous animation loop with friction deceleration to cruising speed
  const animate = useCallback(() => {
    if (!isDraggingRef.current && isActive) {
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

    // Sensitivity
    const angleDelta = deltaX * 0.005
    angleRef.current -= angleDelta
    setRotation(angleRef.current)

    // Instantaneous velocity
    const instantV = -angleDelta / (dt / 16.67)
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
      id="categories-stand"
      onWheel={handleWheel}
      className="relative min-h-[92vh] pt-6 sm:pt-8 pb-12 sm:pb-16 w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#0c1630] dark:to-[#070d1e] select-none hb-decor-stage"
    >
      
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-blue-300/12 via-amber-200/10 to-pink-300/12 dark:from-blue-600/15 dark:via-neutral-800/20 dark:to-pink-600/10 blur-3xl" />
        {/* Subtle geometric display pillar glow */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-80 rounded-full bg-blue-400/8 dark:bg-blue-600/8 blur-2xl" />
      </div>

      {/* Top Section Header (Moved cleanly to top with comfortable clearance) */}
      <div className="relative z-20 pt-2 pb-2 px-4 text-center shrink-0">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-1.5">
          <Eye size={13} className="text-[#015de4]" />
          <span>3D Rotating Category Stand</span>
        </div>
        <h2
          className="text-2xl sm:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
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
                {/* Redesigned Frosted Glass Card with Warm Contrasting Palette */}
                <div className="w-[215px] sm:w-[250px] rounded-3xl p-3.5 bg-white/92 dark:bg-neutral-900/90 backdrop-blur-xl border-2 border-white dark:border-neutral-700/80 shadow-[0_16px_36px_-8px_rgba(36,20,17,0.12),0_4px_16px_rgba(1,93,228,0.08)] flex flex-col justify-between space-y-2.5">
                  
                  {/* Category Image Cover */}
                  <div className="relative h-28 sm:h-32 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-neutral-800 shadow-inner">
                    <img
                      src={cat.coverImage}
                      alt={cat.title}
                      draggable={false}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                      }}
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#015de4] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                      {cat.badge}
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/90 dark:bg-black/85 backdrop-blur-md text-[10px] font-extrabold text-[#1E100D] dark:text-white shadow-xs">
                      {cat.startingPrice}
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1 text-left px-1">
                    <h3
                      className="font-bold text-sm sm:text-base text-[#1E100D] dark:text-white truncate"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-[#4A3E3D] dark:text-slate-300 line-clamp-2 leading-relaxed font-light">
                      {cat.tagline}
                    </p>
                  </div>

                  {/* Explore Action Button */}
                  <Link
                    to={`/menu/${cat.slug}/`}
                    className="w-full py-2 rounded-xl bg-[#015de4] hover:bg-blue-700 text-white text-[11px] font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>View Flavours</span>
                    <ArrowRight size={12} />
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
