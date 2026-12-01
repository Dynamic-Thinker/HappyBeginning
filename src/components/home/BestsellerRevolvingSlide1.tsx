import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, ArrowRight } from 'lucide-react'
import { BESTSELLER_ITEMS, MenuItem } from '../../data/happyBeginningData'
import { Decoration } from '../DecorativeElements'
import { clearMascotReaction } from '../Mascot'
import { SkeletonImage } from '../Skeleton'

interface BestsellerRevolvingSlide1Props {
  isActive?: boolean
}

// Generate static stars for the milkyway galaxy backdrop
const GALAXY_STARS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  x: (i * 37) % 100,
  y: (i * 29) % 100,
  size: (i % 3) + 1.5,
  opacity: 0.3 + ((i % 5) * 0.14),
  duration: 2 + (i % 4),
}))

export default function BestsellerRevolvingSlide1({ isActive = true }: BestsellerRevolvingSlide1Props) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 640 : false))

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const angleRef = useRef(0)
  const velocityRef = useRef(0.0028) // Cruising speed
  const isDraggingRef = useRef(false)
  const lastAngleRef = useRef(0)
  const lastPointerXRef = useRef(0)
  const lastPointerYRef = useRef(0)
  const lastTimeRef = useRef(0)
  const dragDistanceRef = useRef(0)
  const hasDraggedRef = useRef(false)
  const requestRef = useRef<number | null>(null)
  const isPausedRef = useRef(false)
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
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

  // Prevent horizontal trackpad navigation on desktop & map intensity of scroll
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const handleNativeWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault()
        clearMascotReaction()
        // When scrolling left to right (deltaX > 0), the circle moves left to right (angle increases)
        const directDelta = e.deltaX * 0.002
        angleRef.current += directDelta
        setRotation(angleRef.current)

        // Map intensity of scroll to rotational velocity (large scroll = strong, lasting momentum)
        const intensity = Math.sign(e.deltaX) * Math.min(Math.abs(e.deltaX) * 0.00045, 0.035)
        velocityRef.current += intensity
        velocityRef.current = Math.max(Math.min(velocityRef.current, 0.075), -0.075)
      }
    }

    node.addEventListener('wheel', handleNativeWheel, { passive: false })
    return () => node.removeEventListener('wheel', handleNativeWheel)
  }, [])

  // Pause when modal is open or slide is not active
  useEffect(() => {
    isPausedRef.current = selectedItem !== null || !isActive
  }, [selectedItem, isActive])

  // Continuous physics animation loop with long, smooth momentum glide
  const animate = useCallback(() => {
    if (isInViewRef.current && !isPausedRef.current && !isDraggingRef.current) {
      angleRef.current += velocityRef.current

      const baseCruise = 0.0028
      // Maintain the spin direction when cruising
      const targetCruise = (Math.sign(velocityRef.current) || 1) * baseCruise

      // Smooth gradual decay: 0.985 friction factor ensures spin continues and speed gradually decreases over several seconds
      if (Math.abs(velocityRef.current) > baseCruise) {
        velocityRef.current = velocityRef.current * 0.985 + targetCruise * 0.015
      } else {
        velocityRef.current = targetCruise
      }

      setRotation(angleRef.current)
    }

    requestRef.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [animate])

  // Pointer / Touch Drag handlers for direct spin interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    if (selectedItem) return
    clearMascotReaction()
    isDraggingRef.current = true
    setIsDragging(true)
    dragDistanceRef.current = 0
    hasDraggedRef.current = false
    lastPointerXRef.current = e.clientX
    lastPointerYRef.current = e.clientY
    lastTimeRef.current = performance.now()
    velocityRef.current = 0

    // Measure pointer angle relative to center of the turntable
    const rect = carouselRef.current?.getBoundingClientRect()
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    lastAngleRef.current = Math.atan2(e.clientY - centerY, e.clientX - centerX)

    try {
      ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    const now = performance.now()
    const deltaX = e.clientX - lastPointerXRef.current
    const deltaY = e.clientY - lastPointerYRef.current
    const dt = Math.max(now - lastTimeRef.current, 1)

    dragDistanceRef.current += Math.hypot(deltaX, deltaY)
    if (dragDistanceRef.current > 5) {
      hasDraggedRef.current = true
    }

    const rect = carouselRef.current?.getBoundingClientRect()
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2

    // Calculate angular displacement around the turntable center (polar coordinates)
    const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX)
    let dTheta = currentAngle - lastAngleRef.current
    if (dTheta > Math.PI) dTheta -= 2 * Math.PI
    if (dTheta < -Math.PI) dTheta += 2 * Math.PI

    const distFromCenter = Math.hypot(e.clientX - centerX, e.clientY - centerY)
    let angleDelta: number

    if (distFromCenter > 25) {
      // 1:1 tangential rotation matching hand circular motion across entire 360 degrees
      angleDelta = -dTheta
    } else {
      // Near-center fallback to horizontal delta
      angleDelta = deltaX * 0.0055
    }

    angleRef.current += angleDelta
    setRotation(angleRef.current)

    // Calculate instantaneous velocity for sustained inertia on release
    const instantV = angleDelta / (dt / 16.67)
    velocityRef.current = instantV * 0.8

    lastAngleRef.current = currentAngle
    lastPointerXRef.current = e.clientX
    lastPointerYRef.current = e.clientY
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

    // Clamp maximum release velocity
    velocityRef.current = Math.max(Math.min(velocityRef.current, 0.075), -0.075)

    // Clear hasDragged flag after a short delay so click event doesn't trigger modal popup
    setTimeout(() => {
      hasDraggedRef.current = false
    }, 80)
  }

  const numItems = BESTSELLER_ITEMS.length

  // Determine which single item is currently at the center foreground
  let frontIndex = 0
  let maxDepth = -999
  BESTSELLER_ITEMS.forEach((_, idx) => {
    const angle = rotation + (idx * 2 * Math.PI) / numItems
    const d = Math.cos(angle)
    if (d > maxDepth) {
      maxDepth = d
      frontIndex = idx
    }
  })

  return (
    <section
      ref={sectionRef}
      id="bestsellers"
      className="relative min-h-[92vh] py-16 sm:py-24 w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] select-none hb-decor-stage"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Decorative SVG Accents from /hb */}
      {/* Desktop: Complementary accents on left and right edges */}
      <Decoration
        name="cupcake-line-art"
        className="hb-decor pointer-events-none hidden lg:block opacity-65 dark:opacity-35"
        style={{ left: '3%', top: '32%', width: '135px', transform: 'rotate(-10deg)' }}
      />
      <Decoration
        name="chocolate-chunk"
        className="hb-decor pointer-events-none hidden lg:block opacity-75 dark:opacity-45"
        style={{ left: '6%', bottom: '20%', width: '64px', transform: 'rotate(18deg)' }}
      />
      <Decoration
        name="doodle-heart-pink"
        className="hb-decor pointer-events-none hidden lg:block opacity-70 dark:opacity-45"
        style={{ right: '4%', top: '26%', width: '72px', transform: 'rotate(12deg)' }}
      />
      <Decoration
        name="doodle-sparkle"
        className="hb-decor pointer-events-none hidden lg:block opacity-75 dark:opacity-50"
        style={{ right: '7%', bottom: '24%', width: '58px', transform: 'rotate(-8deg)' }}
      />

      {/* Mobile: Accents placed gracefully in top and bottom spaces according to mobile size */}
      <Decoration
        name="cupcake-line-art"
        className="hb-decor pointer-events-none block lg:hidden opacity-55 dark:opacity-35"
        style={{ left: '4%', top: '2%', width: '56px', transform: 'rotate(-10deg)' }}
      />
      <Decoration
        name="doodle-sparkle"
        className="hb-decor pointer-events-none block lg:hidden opacity-65"
        style={{ right: '8%', top: '2.5%', width: '32px' }}
      />
      <Decoration
        name="doodle-heart-pink"
        className="hb-decor pointer-events-none block lg:hidden opacity-60"
        style={{ right: '22%', top: '5%', width: '38px', transform: 'rotate(12deg)' }}
      />
      <Decoration
        name="chocolate-chunk"
        className="hb-decor pointer-events-none block lg:hidden opacity-65"
        style={{ left: '6%', bottom: '3%', width: '46px', transform: 'rotate(20deg)' }}
      />
      <Decoration
        name="doodle-sparkle"
        className="hb-decor pointer-events-none block lg:hidden opacity-60"
        style={{ left: '26%', bottom: '2%', width: '28px' }}
      />
      <Decoration
        name="doodle-heart-pink"
        className="hb-decor pointer-events-none block lg:hidden opacity-60"
        style={{ right: '6%', bottom: '3.5%', width: '38px', transform: 'rotate(-8deg)' }}
      />

      {/* Milky Way Galaxy Atmosphere & Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Cosmic Aurora Blurs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-blue-400/12 via-pink-400/10 to-amber-300/12 dark:from-blue-600/15 dark:via-purple-600/10 dark:to-pink-600/12 blur-3xl" />
        
        {/* Twinkling Galaxy Stars */}
        {GALAXY_STARS.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white dark:bg-amber-100 shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse"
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
        <div className="absolute top-24 left-8 text-amber-400/60 animate-bounce" style={{ animationDuration: '3.5s' }}>
          <Sparkles size={20} />
        </div>
        <div className="absolute bottom-32 right-10 text-pink-400/60 animate-bounce" style={{ animationDuration: '4.2s' }}>
          <Sparkles size={18} />
        </div>
      </div>

      {/* Top Section Header */}
      <div className="relative z-20 pt-4 sm:pt-6 pb-2 px-4 text-center shrink-0">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-2">
          <Sparkles size={13} className="text-[#F59E0B]" />
          <span>Signature Masterpieces</span>
        </div>
        <h2
          className="text-2xl sm:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Our Best Sellers
        </h2>
      </div>

      {/* Middle Interactive Revolving Galaxy Carousel */}
      <div
        ref={carouselRef}
        className="relative z-10 flex-1 w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y mt-4 sm:mt-8 mb-2 -translate-y-4 sm:translate-y-0"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* 3D Platform Pedestal Ring */}
        <div
          className="absolute w-[320px] sm:w-[480px] lg:w-[620px] h-[180px] sm:h-[240px] lg:h-[300px] rounded-[100%] border-4 border-white/70 dark:border-white/10 bg-white/20 dark:bg-white/[0.035] shadow-[0_24px_50px_rgba(1,93,228,0.12)] pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotateX(-12deg)',
          }}
        >
          <div className="absolute inset-4 rounded-[100%] border border-blue-200/40 dark:border-blue-900/40" />
        </div>

        {/* Center Turntable Anchor for Chef Mascot Flight & Docking */}
        <div
          id="bestseller-turntable-center"
          className="absolute pointer-events-none w-4 h-4 rounded-full z-[50]"
          style={{
            left: '50%',
            top: '43%',
            transform: 'translate(-50%, -50%)',
          }}
          aria-hidden="true"
        >
          {/* Subtle Pedestal Cushion Glow */}
          <div className="absolute -inset-10 sm:-inset-14 rounded-full bg-blue-500/10 dark:bg-blue-400/15 blur-xl pointer-events-none" />
        </div>

        {/* Orbiting Dessert Items */}
        <div className="relative w-full h-full max-w-4xl flex items-center justify-center pointer-events-none">
          {BESTSELLER_ITEMS.map((item, index) => {
            const itemAngle = rotation + (index * 2 * Math.PI) / numItems
            
            const radiusX = isMobile ? 125 : 230
            const radiusY = isMobile ? 65 : 95

            const x = Math.sin(itemAngle) * radiusX
            const y = Math.cos(itemAngle) * radiusY

            const depth = Math.cos(itemAngle)
            const normalizedDepth = (depth + 1) / 2

            const baseScale = 0.68 + normalizedDepth * 0.46
            const isWaffle = item.id.includes('wf') || item.name.toLowerCase().includes('waffle')
            const scale = isWaffle ? baseScale * 0.75 : baseScale
            const opacity = 0.65 + normalizedDepth * 0.35
            const zIndex = Math.round(normalizedDepth * 100) + 10

            const imageSrc = item.transparent || item.image
            const isCenterFront = index === frontIndex

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation()
                  // Open ONLY on intentional click, NEVER after dragging
                  if (!hasDraggedRef.current && !isDraggingRef.current) {
                    setSelectedItem(item)
                    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                }}
                className="absolute cursor-pointer active:scale-95 will-change-transform pointer-events-auto"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`,
                  zIndex,
                  opacity,
                }}
              >
                {/* Dessert Container */}
                <div className="group relative flex flex-col items-center">
                  
                  {/* Subtle Soft Glow & Shadow on Floor */}
                  <div
                    className="absolute -bottom-3 w-3/4 h-6 rounded-full bg-black/25 dark:bg-black/50 blur-md pointer-events-none transition-opacity"
                    style={{ opacity: normalizedDepth }}
                  />

                  {/* Transparent High-Res Product Image with Skeleton Loader */}
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 flex items-center justify-center drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] group-hover:scale-108 transition-transform duration-300">
                    <SkeletonImage
                      src={imageSrc}
                      alt={item.name}
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none"
                      skeletonClassName="rounded-full"
                      containerClassName="w-full h-full flex items-center justify-center"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = item.image
                      }}
                    />
                  </div>

                  {/* Compact Floating Label (Shown ONLY for the single item at the front center) */}
                  <div
                    className={`mt-1.5 text-center transition-all duration-300 pointer-events-none ${
                      isCenterFront ? 'visible opacity-100 scale-100 translate-y-0' : 'invisible opacity-0 scale-95 translate-y-1'
                    }`}
                  >
                    <span className="inline-block px-3.5 py-1 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-white/80 dark:border-neutral-700 text-xs font-black text-[#1E100D] dark:text-white shadow-lg">
                      {item.name}
                    </span>
                    <span className="ml-2 px-2.5 py-0.5 rounded-full bg-[#015de4] text-white text-[11px] font-black shadow-sm">
                      {item.priceDisplay}
                    </span>
                  </div>

                </div>
              </div>
            )
          })}
        </div>
      </div>

      
      {/* Click-to-Enlarge Modal Sheet with Paused Spin */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              key="bestseller-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                key="bestseller-modal-card"
                initial={{ scale: 0.9, opacity: 0, y: 25 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 15 }}
                transition={{ type: 'spring', damping: 28, stiffness: 340 }}
                className="relative w-full max-w-sm rounded-3xl bg-[#FFFDF9] dark:bg-neutral-900 border-2 border-white/90 dark:border-neutral-700 shadow-2xl overflow-hidden p-6 text-center space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Accessible Top-Right Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:text-[#015de4] flex items-center justify-center transition-colors z-20"
                  aria-label="Close details"
                >
                  <X size={16} />
                </button>

                {/* Badge & Price */}
                <div className="flex items-center justify-between pr-8">
                  <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold uppercase tracking-wider">
                    {selectedItem.badge || 'Bestseller'}
                  </span>
                  <span className="text-sm font-extrabold text-[#015de4] dark:text-[#3b82f6] px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80">
                    {selectedItem.priceDisplay}
                  </span>
                </div>

                {/* Large Centered Transparent Image with Skeleton Loader */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center drop-shadow-[0_16px_28px_rgba(0,0,0,0.22)]">
                  <SkeletonImage
                    src={selectedItem.transparent || selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-contain"
                    skeletonClassName="rounded-3xl"
                    containerClassName="w-full h-full flex items-center justify-center"
                  />
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <h3
                    className="text-2xl font-black text-[#1E100D] dark:text-white"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {selectedItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Action Button: Explore All in Category */}
                <div className="pt-2">
                  <a
                    href={`/menu/${selectedItem.category === 'bowl-cakes' ? 'bowl-cakes' : selectedItem.category === 'choco-laban' ? 'choco-laban' : selectedItem.category === 'waffles' ? 'waffles' : 'truffle-delight-brownie-cups'}/`}
                    className="w-full py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Explore All in {selectedItem.category.replace('-', ' ').toUpperCase()}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Interaction hint sits below the platter without changing dessert positioning */}
      <div className="relative z-20 flex justify-center px-4 mt-1 sm:mt-2 lg:mt-12 xl:mt-14 lg:translate-y-22 xl:translate-y-24 pb-1 pointer-events-none opacity-75 select-none">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB6C8]/60 bg-white/75 dark:bg-slate-900/65 px-3 py-1.5 text-[10px] sm:text-xs font-semibold tracking-wide text-[#015de4] dark:text-blue-300 shadow-[0_4px_14px_rgba(1,93,228,0.08)] backdrop-blur-md">
          <span className="text-[#E78AA8] animate-pulse">✦</span>
          Spin💫 to discover your next craving
        </span>
      </div>
    </section>
  )
}
