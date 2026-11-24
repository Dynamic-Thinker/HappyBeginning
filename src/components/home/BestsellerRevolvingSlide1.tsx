import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, ArrowRight } from 'lucide-react'
import { BESTSELLER_ITEMS, MenuItem } from '../../data/happyBeginningData'
import { BestSellersDecorations } from '../DecorativeElements'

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
  const velocityRef = useRef(0.0035) // Slow cruising speed
  const isDraggingRef = useRef(false)
  const lastPointerXRef = useRef(0)
  const lastTimeRef = useRef(0)
  const requestRef = useRef<number | null>(null)
  const isPausedRef = useRef(false)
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

  // Pause when modal is open or slide is not active
  useEffect(() => {
    isPausedRef.current = selectedItem !== null || !isActive
  }, [selectedItem, isActive])

  // Continuous physics animation loop (Apple-style inertia + slow cruising rotation)
  const animate = useCallback(() => {
    if (isInViewRef.current && !isPausedRef.current && !isDraggingRef.current) {
      angleRef.current += velocityRef.current

      // Natural gradual deceleration back to cruising speed (human spinning wheel)
      const cruiseSpeed = 0.0032
      if (Math.abs(velocityRef.current) > cruiseSpeed) {
        velocityRef.current = velocityRef.current * 0.948 + (Math.sign(velocityRef.current) * cruiseSpeed) * 0.052
      } else {
        velocityRef.current = cruiseSpeed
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
    isDraggingRef.current = true
    setIsDragging(true)
    lastPointerXRef.current = e.clientX
    lastTimeRef.current = performance.now()
    velocityRef.current = 0
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    const now = performance.now()
    const deltaX = e.clientX - lastPointerXRef.current
    const dt = Math.max(now - lastTimeRef.current, 1)

    // Sensitivity factor
    const angleDelta = deltaX * 0.0055
    angleRef.current += angleDelta
    setRotation(angleRef.current)

    // Calculate instantaneous velocity for inertia on release
    const instantV = angleDelta / (dt / 16.67)
    velocityRef.current = instantV * 0.65

    lastPointerXRef.current = e.clientX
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

    // Clamp maximum release velocity so it doesn't spin uncontrollably
    velocityRef.current = Math.max(Math.min(velocityRef.current, 0.065), -0.065)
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
    <section ref={sectionRef} id="bestsellers" className="relative min-h-[92vh] py-16 sm:py-24 w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] select-none hb-decor-stage">
      
      {/* Decorative Assets from AGENT-INSTRUCTIONS.md */}
      <BestSellersDecorations />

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

      {/* Top Section Header (Moved to top of spinner) */}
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
        className="relative z-10 flex-1 w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y mt-4 sm:mt-8 mb-2"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* 3D Platform Pedestal Ring - Centered in middle of both X and Y axes */}
        <div
          className="absolute w-[320px] sm:w-[480px] lg:w-[620px] h-[180px] sm:h-[240px] lg:h-[300px] rounded-[100%] border-4 border-white/70 dark:border-white/10 bg-white/35 dark:bg-white/5 backdrop-blur-md shadow-[0_24px_50px_rgba(1,93,228,0.12)] pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotateX(-12deg)',
          }}
        >
          {/* Inner Groove Ring */}
          <div className="absolute inset-4 rounded-[100%] border border-blue-200/40 dark:border-blue-900/40" />
        </div>

        {/* 7 Orbiting Dessert Items - Centered exactly on the base plate */}
        <div className="relative w-full h-full max-w-4xl flex items-center justify-center pointer-events-none">
          {BESTSELLER_ITEMS.map((item, index) => {
            // Angle around the orbit (0 is front-center)
            const itemAngle = rotation + (index * 2 * Math.PI) / numItems
            
            // Radii: in desktop centered exactly on x and y axes; in mobile circumference reduced, centered vertically while preserving horizontal alignment
            const radiusX = isMobile ? 125 : 230
            const radiusY = isMobile ? 65 : 95

            // Position on tilted elliptical orbit (angle = 0 is front-center, positive angle moves right)
            const x = Math.sin(itemAngle) * radiusX
            const y = Math.cos(itemAngle) * radiusY

            // Depth calculation: cos(itemAngle) ranges from -1 (far back) to +1 (front)
            const depth = Math.cos(itemAngle) // -1 to 1
            const normalizedDepth = (depth + 1) / 2 // 0 to 1

            // Scale & visual depth: Front items are large and crisp; back items are smaller and partially obscured
            const baseScale = 0.68 + normalizedDepth * 0.46 // 0.68 to 1.14
            const isWaffle = item.id.includes('wf') || item.name.toLowerCase().includes('waffle')
            const scale = isWaffle ? baseScale * 0.75 : baseScale // Reduced waffle size to 0.75x of other items
            const opacity = 0.65 + normalizedDepth * 0.35 // 0.65 to 1.0
            const zIndex = Math.round(normalizedDepth * 100) + 10

            const imageSrc = item.transparent || item.image
            const isCenterFront = index === frontIndex

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation()
                  if (!isDragging) {
                    setSelectedItem(item)
                    // Move page to the bestsellers section smoothly so card is fully in view
                    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                }}
                className="absolute cursor-pointer transition-transform duration-75 active:scale-95 will-change-transform pointer-events-auto"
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

                  {/* Transparent High-Res Product Image */}
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 flex items-center justify-center drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] group-hover:scale-108 transition-transform duration-300">
                    <img
                      src={imageSrc}
                      alt={item.name}
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = item.image
                      }}
                    />
                  </div>

                  {/* Compact Floating Label (Shown ONLY for the single item at the front center) */}
                  <div
                    className={`mt-1.5 text-center transition-all duration-300 pointer-events-none ${
                      isCenterFront ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-1'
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

      {/* Click-to-Enlarge Modal Sheet with Paused Spin (Rendered at Root Body Level via createPortal) */}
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
                {/* Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold uppercase tracking-wider">
                    {selectedItem.badge || 'Bestseller'}
                  </span>
                  <span className="text-sm font-extrabold text-[#015de4] dark:text-[#3b82f6] px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80">
                    {selectedItem.priceDisplay}
                  </span>
                </div>

                {/* Large Centered Transparent Image */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto flex items-center justify-center drop-shadow-[0_16px_28px_rgba(0,0,0,0.22)]">
                  <img
                    src={selectedItem.transparent || selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-contain"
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

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`/menu/${selectedItem.category === 'bowl-cakes' ? 'bowl-cakes' : selectedItem.category === 'choco-laban' ? 'choco-laban' : selectedItem.category === 'waffles' ? 'waffles' : 'truffle-delight-brownie-cups'}/`}
                    className="w-full py-3 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Explore All in {selectedItem.category.replace('-', ' ').toUpperCase()}</span>
                    <ArrowRight size={14} />
                  </a>

                  {/* Tiny Close Button at bottom */}
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="w-full py-2 rounded-xl text-xs font-semibold text-[#604E4B] dark:text-slate-400 hover:text-[#015de4] transition-colors flex items-center justify-center gap-1"
                  >
                    <X size={14} />
                    <span>Close &amp; Resume Spin</span>
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  )
}
