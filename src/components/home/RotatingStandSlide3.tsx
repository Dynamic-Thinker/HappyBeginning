import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { MENU_CATEGORIES } from '../../data/happyBeginningData'
import { Decoration } from '../DecorativeElements'
import { SkeletonImage } from '../Skeleton'

interface RotatingStandSlide3Props {
  isActive?: boolean
}

interface OrbitalItem {
  src: string
  deltaTheta: number
  desktop: {
    radiusX: number
    radiusY: number
    yOffset: number
    size: number
    baseRotate: number
  }
  mobile: {
    radiusX: number
    radiusY: number
    yOffset: number
    size: number
    baseRotate: number
  }
}

// Category-specific celestial decorative elements revolving in an orbital trajectory around the cards
const CATEGORY_ORBITAL_ELEMENTS: Record<string, OrbitalItem[]> = {
  'bowl-cakes': [
    {
      src: '/assets/menu/floating-clean/whipped_cream_1.png',
      deltaTheta: -0.42,
      desktop: { radiusX: 560, radiusY: 110, yOffset: -145, size: 102, baseRotate: -14 },
      mobile: { radiusX: 125, radiusY: 40, yOffset: -185, size: 52, baseRotate: -10 },
    },
    {
      src: '/assets/menu/floating-clean/choco_cake_slice_1.png',
      deltaTheta: 0.05,
      desktop: { radiusX: 610, radiusY: 130, yOffset: 0, size: 110, baseRotate: 16 },
      mobile: { radiusX: 135, radiusY: 45, yOffset: -165, size: 54, baseRotate: 14 },
    },
    {
      src: '/assets/menu/floating-clean/pound_cake_1.png',
      deltaTheta: 0.48,
      desktop: { radiusX: 550, radiusY: 110, yOffset: 145, size: 94, baseRotate: 8 },
      mobile: { radiusX: 130, radiusY: 45, yOffset: 195, size: 54, baseRotate: 6 },
    },
  ],
  'choco-laban': [
    {
      src: '/assets/menu/floating-clean/brownie_4.png',
      deltaTheta: -0.40,
      desktop: { radiusX: 570, radiusY: 115, yOffset: -140, size: 104, baseRotate: 10 },
      mobile: { radiusX: 128, radiusY: 42, yOffset: -188, size: 54, baseRotate: 12 },
    },
    {
      src: '/assets/menu/floating-clean/choco_chunk_1.png',
      deltaTheta: 0.08,
      desktop: { radiusX: 620, radiusY: 135, yOffset: 10, size: 106, baseRotate: -14 },
      mobile: { radiusX: 138, radiusY: 46, yOffset: -160, size: 56, baseRotate: -8 },
    },
    {
      src: '/assets/menu/floating-clean/choco_curl_1.png',
      deltaTheta: 0.46,
      desktop: { radiusX: 555, radiusY: 115, yOffset: 140, size: 92, baseRotate: 12 },
      mobile: { radiusX: 132, radiusY: 44, yOffset: 198, size: 54, baseRotate: 10 },
    },
  ],
  'truffle-delight': [
    {
      src: '/assets/menu/floating-clean/choco_shard_small.png',
      deltaTheta: -0.44,
      desktop: { radiusX: 565, radiusY: 110, yOffset: -150, size: 96, baseRotate: -15 },
      mobile: { radiusX: 126, radiusY: 40, yOffset: -182, size: 50, baseRotate: -12 },
    },
    {
      src: '/assets/menu/floating-clean/choco_curl_2.png',
      deltaTheta: 0.04,
      desktop: { radiusX: 615, radiusY: 125, yOffset: -5, size: 106, baseRotate: 10 },
      mobile: { radiusX: 136, radiusY: 45, yOffset: -168, size: 56, baseRotate: 14 },
    },
    {
      src: '/assets/menu/floating-clean/truffle_bark_3.png',
      deltaTheta: 0.48,
      desktop: { radiusX: 545, radiusY: 105, yOffset: 150, size: 92, baseRotate: -8 },
      mobile: { radiusX: 128, radiusY: 42, yOffset: 192, size: 52, baseRotate: -6 },
    },
  ],
  'waffles': [
    {
      src: '/assets/menu/floating-clean/waffle_piece_3.png',
      deltaTheta: -0.38,
      desktop: { radiusX: 575, radiusY: 120, yOffset: -140, size: 110, baseRotate: 14 },
      mobile: { radiusX: 130, radiusY: 44, yOffset: -186, size: 56, baseRotate: 14 },
    },
    {
      src: '/assets/menu/floating-clean/choco_chunk_4.png',
      deltaTheta: 0.06,
      desktop: { radiusX: 625, radiusY: 130, yOffset: 5, size: 108, baseRotate: -10 },
      mobile: { radiusX: 140, radiusY: 48, yOffset: -162, size: 54, baseRotate: -10 },
    },
    {
      src: '/assets/menu/floating-clean/waffle_butter_1.png',
      deltaTheta: 0.44,
      desktop: { radiusX: 560, radiusY: 115, yOffset: 145, size: 96, baseRotate: 18 },
      mobile: { radiusX: 134, radiusY: 45, yOffset: 200, size: 54, baseRotate: 12 },
    },
  ],
  'stick-waffles': [
    {
      src: '/assets/menu/floating-clean/butter_pat.png',
      deltaTheta: -0.42,
      desktop: { radiusX: 555, radiusY: 110, yOffset: -145, size: 104, baseRotate: -8 },
      mobile: { radiusX: 125, radiusY: 40, yOffset: -184, size: 54, baseRotate: -8 },
    },
    {
      src: '/assets/menu/floating-clean/pancakes_pair.png',
      deltaTheta: 0.05,
      desktop: { radiusX: 610, radiusY: 135, yOffset: -10, size: 108, baseRotate: 16 },
      mobile: { radiusX: 136, radiusY: 46, yOffset: -166, size: 58, baseRotate: 12 },
    },
    {
      src: '/assets/menu/floating-clean/waffle_shard_1.png',
      deltaTheta: 0.46,
      desktop: { radiusX: 550, radiusY: 110, yOffset: 140, size: 94, baseRotate: -12 },
      mobile: { radiusX: 130, radiusY: 42, yOffset: 194, size: 52, baseRotate: -10 },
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
        // Match the drag gesture: a rightward trackpad swipe should rotate
        // the carousel in the same direction as dragging the cards to the right.
        angleRef.current -= e.deltaX * 0.003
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
      className="relative h-[calc(110svh-4.5rem)] min-h-[620px] pt-5 sm:pt-6 pb-3 sm:pb-4 w-full max-w-full flex flex-col justify-start overflow-hidden overflow-x-clip bg-[radial-gradient(circle_at_10%_30%,rgba(255,185,205,0.42)_0%,transparent_50%),radial-gradient(circle_at_50%_28%,rgba(255,245,230,0.58)_0%,transparent_54%),radial-gradient(circle_at_90%_32%,rgba(164,212,255,0.42)_0%,transparent_50%),radial-gradient(ellipse_at_50%_92%,rgba(215,236,255,0.65)_0%,transparent_72%),linear-gradient(135deg,#FFF5F8_0%,#FFFDF9_42%,#F1F6FF_100%)] dark:bg-gradient-to-b dark:from-[#070d1e] dark:via-[#0c1630] dark:to-[#070d1e] select-none hb-decor-stage"
    >
      
      {/* Milky Way Galaxy Atmosphere & Soft Pastel Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Ambient Pastel Aurora Radiance */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full bg-[radial-gradient(circle,rgba(255,235,215,0.30)_0%,rgba(255,195,215,0.20)_35%,rgba(215,235,255,0.22)_65%,transparent_78%)] dark:bg-gradient-to-tr dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[520px] h-48 rounded-full bg-gradient-to-r from-pink-200/25 via-blue-200/35 to-blue-300/30 dark:bg-blue-600/8 blur-2xl" />

        {/* Twinkling Ethereal Stars */}
        {GALAXY_STARS.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white dark:bg-amber-100 shadow-[0_0_8px_rgba(255,255,255,0.85)] animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.75,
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

      {/* 3D Rotating Stand Division */}
      <div
        className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y mt-1 sm:mt-3 mb-0 -translate-y-[-20px] sm:-translate-y-[-35px]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Celestial Orbital Decorative Elements - Planets revolving around the Sun (Cards) */}
        <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center z-10">
          {MENU_CATEGORIES.map((cat, catIdx) => {
            const items = CATEGORY_ORBITAL_ELEMENTS[cat.id] || []
            const baseAngle = rotation + (catIdx * 2 * Math.PI) / numCategories

            return items.map((item, itemIdx) => {
              const itemAngle = baseAngle + item.deltaTheta
              const params = isMobile ? item.mobile : item.desktop

              // Orbital planetary position relative to center of the cards
              const itemX = Math.sin(itemAngle) * params.radiusX
              const itemZ = Math.cos(itemAngle) // +1 in front, -1 in back
              const itemY = -Math.cos(itemAngle) * params.radiusY + params.yOffset

              // Perspective scale and natural celestial tilt
              const itemScale = isMobile ? (0.84 + (itemZ + 1) * 0.14) : (0.88 + (itemZ + 1) * 0.16)
              const itemRotate = params.baseRotate + Math.sin(itemAngle) * 9

              // Disappear near the cards, rotate in imaginary background, reappear when clearing the cards
              let alpha = 0

              if (isMobile) {
                // Precise 2D card clearance exclusion on mobile
                const normX = Math.abs(itemX) / 125
                const normY = Math.abs(itemY) / 170
                const cardDistance = Math.max(normX, normY)

                if (cardDistance <= 1.05) {
                  alpha = 0
                } else if (cardDistance < 1.35) {
                  const t = (cardDistance - 1.05) / 0.30
                  alpha = t * t * (3 - 2 * t)
                } else {
                  alpha = 1
                }
              } else {
                // Desktop: cards span up to ~370px, elements inhabit wide open wings
                const absX = Math.abs(itemX)
                const fadeStart = 370
                const fadeFull = 480

                if (absX >= fadeFull) {
                  alpha = 1
                } else if (absX > fadeStart) {
                  const t = (absX - fadeStart) / (fadeFull - fadeStart)
                  alpha = t * t * (3 - 2 * t)
                } else {
                  alpha = 0
                }
              }

              // Depth modulation: front items are fully visible, back items have ethereal depth
              const depthMultiplier = itemZ >= 0 ? 1 : (0.7 + (itemZ + 1) * 0.3)
              const finalOpacity = alpha * depthMultiplier

              if (finalOpacity <= 0.005) return null

              const itemZIndex = itemZ < 0 ? 2 : 8

              return (
                <div
                  key={`orbital-${cat.id}-${itemIdx}`}
                  className="absolute pointer-events-none will-change-transform"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: `${params.size}px`,
                    transform: `translate3d(calc(-50% + ${itemX}px), calc(-50% + ${itemY}px), ${itemZ * 30}px) scale(${itemScale}) rotate(${itemRotate}deg)`,
                    opacity: finalOpacity,
                    zIndex: itemZIndex,
                  }}
                >
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto object-contain select-none drop-shadow-[0_10px_22px_rgba(36,20,17,0.14)] dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
                  />
                </div>
              )
            })
          })}
        </div>

        {/* Glossy Showroom Turntable Floor Ring */}
        <div
          className="absolute w-[340px] sm:w-[500px] lg:w-[680px] h-[170px] sm:h-[240px] lg:h-[290px] rounded-[100%] border-[2px] border-white/70 dark:border-white/10 bg-gradient-to-b from-white/50 via-white/20 to-transparent dark:from-neutral-800/40 dark:to-transparent backdrop-blur-md shadow-[0_28px_60px_rgba(1,93,228,0.12)] pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotateX(-15deg)',
          }}
        >
          <div className="absolute inset-5 rounded-[100%] border border-blue-200/40 dark:border-blue-900/30" />
        </div>

        {/* 5 Rotating Category Cards - Perfectly concentric with the base plate */}
        <div
          className="relative z-20 w-full h-full max-w-4xl flex items-center justify-center pointer-events-none"
          style={{
            perspective: isMobile ? '900px' : '1100px',
            perspectiveOrigin: '50% 50%',
            transformStyle: 'preserve-3d',
          }}
        >
          {MENU_CATEGORIES.map((cat, index) => {
            const cardAngle = rotation + (index * 2 * Math.PI) / numCategories

            // Radii: balanced so flanking cards are visible with authentic Apple perspective
             // Arrange cards around a full elliptical ring on both desktop and mobile.
            // The front card sits at the bottom; rear cards travel behind the center.
            // A shallow elliptical orbit keeps cards within the section viewport.
            const radiusX = isMobile ? 142 : 235
            const radiusY = isMobile ? 48 : 82

            // Foreground cards sit slightly higher; rear cards descend behind them.
            const x = Math.sin(cardAngle) * radiusX
            const y = -Math.cos(cardAngle) * radiusY + (isMobile ? 4 : 8)

            const depth = Math.cos(cardAngle) // 1 in front, -1 in back
            const normalizedDepth = (depth + 1) / 2 // 0 to 1

            // Stronger depth separation on mobile keeps the front card visibly
            // passing in front of neighbouring cards during the orbital turn.
            const scale = isMobile
              ? 0.58 + normalizedDepth * 0.42
              : 0.72 + normalizedDepth * 0.38
            // Do not fade the cards out as they pass behind the center card.
            // Their depth order, rather than opacity, communicates the orbit.
            const opacity = isMobile
              ? 1
              : 0.58 + normalizedDepth * 0.42
            const zIndex = Math.floor(normalizedDepth * 1000) + 10

            // Mobile cards rotate more strongly and travel farther in Z.
            // The rear card remains present behind the center card, then naturally
            // grows and moves in front as its orbital angle advances.
            const rotateY = -Math.sin(cardAngle) * (isMobile ? 34 : 16)
            const rotateZ = Math.sin(cardAngle) * (isMobile ? 1.5 : 2.5)
            const zTranslate = depth * (isMobile ? 150 : 120)

            return (
              <div
                key={cat.id}
                className="absolute will-change-transform pointer-events-auto"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${zTranslate}px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'visible',
                  zIndex,
                  opacity,
                }}
              >
                {/* Contact Shadow & Floor Glow under each card */}
                <div
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-md pointer-events-none -z-10"
                  style={{
                    background: 'radial-gradient(ellipse, rgba(1,93,228,0.28) 0%, rgba(35,65,110,0.16) 45%, transparent 70%)',
                  }}
                />

                {/* Inverted Glass Floor Mirrored Reflection */}
                <div
                  className="absolute -bottom-[70px] sm:-bottom-[82px] left-0 right-0 h-[66px] sm:h-[78px] pointer-events-none overflow-hidden opacity-30 select-none -z-20"
                  style={{
                    transform: 'scaleY(-1)',
                    maskImage: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 80%)',
                    WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 80%)',
                    filter: 'blur(2px)',
                  }}
                  aria-hidden="true"
                >
                  <div className="w-full rounded-[30px] sm:rounded-[36px] p-3.5 sm:p-4 bg-white/75 dark:bg-neutral-800/60 border border-white/60">
                    <div className="w-full py-2.5 sm:py-3 rounded-full bg-gradient-to-b from-[#1a73e8] to-[#015de4]" />
                  </div>
                </div>

                {/* Premium Apple-Inspired Glassmorphic Card */}
                <div
                  className="relative group/card w-[190px] min-[390px]:w-[202px] sm:w-[272px] rounded-[26px] sm:rounded-[36px] p-3.5 sm:p-4 border-[1.5px] border-white/95 dark:border-white/20 backdrop-blur-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-[0_28px_60px_-8px_rgba(1,93,228,0.25),0_12px_24px_rgba(35,65,110,0.10)]"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.82) 48%, rgba(255, 252, 248, 0.88) 100%)',
                    backdropFilter: 'blur(28px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                    boxShadow: '0 24px 48px -8px rgba(35, 65, 110, 0.14), 0 8px 18px -4px rgba(0, 0, 0, 0.04), inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.98)',
                  }}
                >
                  {/* Specular Rim Light Top Highlight */}
                  <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none opacity-95" />

                  {/* Category Image Cover with Apple Rounded Bezel */}
                  <div className="relative h-[158px] min-[390px]:h-[168px] sm:h-44 w-full rounded-[22px] sm:rounded-[26px] overflow-hidden bg-gradient-to-br from-amber-50/50 via-white/50 to-blue-50/50 dark:from-neutral-800 dark:to-neutral-900 shadow-inner">
                    <SkeletonImage
                      src={cat.coverImage}
                      alt={cat.title}
                      draggable={false}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-106"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                      }}
                    />
                    
                    {/* Subtle contrast gradient for badge legibility without darkening food */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 pointer-events-none" />

                    {/* Category Badge - Vibrant Electric-Blue Pill */}
                    <div className="absolute top-3 left-3 hidden sm:block px-3 py-1 rounded-full bg-[#015de4] text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-md shadow-blue-700/35">
                      {cat.badge}
                    </div>

                    {/* Price Tag - Floating Frosted White Glass Pill */}
                    <div className="absolute bottom-3 right-3 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md text-[11px] sm:text-xs font-black text-[#1E100D] dark:text-white shadow-md shadow-black/8 border border-white/80 dark:border-white/20">
                      {cat.startingPrice}
                    </div>
                  </div>

                  {/* Title & Tagline Direct on Apple Glass */}
                  <div className="flex flex-col text-left px-1 pt-3 sm:pt-3.5 pb-0.5">
                    <h3
                      className="font-black text-lg sm:text-[20px] text-[#1E100D] dark:text-white leading-snug tracking-tight"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {cat.title}
                    </h3>
                    <p className="hidden sm:block text-xs sm:text-[13px] text-[#604E4B] dark:text-neutral-300 line-clamp-2 leading-relaxed mt-1 sm:mt-1.5 font-normal">
                      {cat.tagline}
                    </p>
                  </div>

                  {/* Glossy Electric-Blue Pill CTA Button */}
                  <Link
                    to={`/menu/${cat.slug}/`}
                    className="w-full mt-3 sm:mt-3.5 py-2.5 sm:py-3 rounded-full bg-gradient-to-b from-[#1a73e8] via-[#015de4] to-[#0047ba] hover:brightness-105 active:scale-[0.98] text-white text-xs sm:text-[13px] font-bold shadow-[0_8px_20px_rgba(1,93,228,0.36),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all flex items-center justify-center gap-1.5 group/btn"
                  >
                    <span>View Flavours</span>
                    <ArrowRight size={14} className="stroke-[2.5] transition-transform duration-200 group-hover/btn:translate-x-1" />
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
