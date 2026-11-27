import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useTransform, useMotionValue, useReducedMotion, animate, PanInfo } from 'framer-motion'
import { Star, ArrowRight, ExternalLink, RotateCcw } from 'lucide-react'
import { googleReviews } from '../data/googleReviews'
import { SkeletonImage } from './Skeleton'

// Official Google 'G' 4-color brand icon
function GoogleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  )
}

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center justify-center gap-0.5 mt-1 mb-1.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= rating
              ? 'text-amber-400 fill-amber-400 drop-shadow-[0_1px_3px_rgba(245,158,11,0.45)]'
              : 'text-slate-200 dark:text-neutral-700'
          }
        />
      ))}
    </div>
  )
}

// Canonical scattered positions for desktop constellation view (preserved)
// Plus content-tailored heights for mobile view to display complete text naturally with zero scrollbars
const REVIEW_ITEMS = [
  {
    // Card 0: KG, ISAAC (5 stars)
    review: googleReviews[1],
    pctX: 3,
    pctY: 24,
    expandedOffsetX: 0,
    expandedOffsetY: -15,
    mobileHeight: 260,
    glowGradient: 'from-pink-300/40 via-rose-200/30 to-amber-200/20 dark:from-pink-900/30 dark:to-purple-900/20',
  },
  {
    // Card 1: Jenchuimei Kamei (5 stars)
    review: googleReviews[4],
    pctX: 28,
    pctY: 4,
    expandedOffsetX: -30,
    expandedOffsetY: 0,
    mobileHeight: 315,
    glowGradient: 'from-amber-200/40 via-yellow-100/30 to-orange-200/20 dark:from-amber-900/30 dark:to-yellow-900/20',
  },
  {
    // Card 2: Bathala Sucharitha (5 stars)
    review: googleReviews[5],
    pctX: 53,
    pctY: 3,
    expandedOffsetX: -40,
    expandedOffsetY: 0,
    mobileHeight: 260,
    glowGradient: 'from-sky-200/40 via-blue-100/30 to-indigo-200/20 dark:from-sky-900/30 dark:to-blue-900/20',
  },
  {
    // Card 3: Sathya Gopalakrishnan (5 stars)
    review: googleReviews[2],
    pctX: 75,
    pctY: 18,
    expandedOffsetX: -115,
    expandedOffsetY: -10,
    mobileHeight: 230,
    glowGradient: 'from-indigo-200/40 via-purple-100/30 to-pink-200/20 dark:from-indigo-900/30 dark:to-purple-900/20',
  },
  {
    // Card 4: Prasanth Perry (4 stars)
    review: googleReviews[3],
    pctX: 14,
    pctY: 58,
    expandedOffsetX: -20,
    expandedOffsetY: -75,
    mobileHeight: 250,
    glowGradient: 'from-rose-200/40 via-pink-100/30 to-amber-200/20 dark:from-rose-900/30 dark:to-pink-900/20',
  },
  {
    // Card 5: Dreamart (5 stars, Signature bowl cake review - Longest content)
    review: googleReviews[0],
    pctX: 47,
    pctY: 53,
    expandedOffsetX: -55,
    expandedOffsetY: -85,
    mobileHeight: 365,
    glowGradient: 'from-blue-300/50 via-sky-200/40 to-blue-400/30 dark:from-blue-900/40 dark:to-cyan-900/20',
    isFeatured: true,
  },
]

interface CardInnerProps {
  review: (typeof googleReviews)[number]
  glowGradient: string
  isFeatured?: boolean
  isExpanded?: boolean
}

function ReviewCardInner({
  review,
  glowGradient,
  isFeatured = false,
  isExpanded = false,
}: CardInnerProps) {
  return (
    <div className="relative group/card h-full w-full">
      {/* Ambient Colored Glow behind Card */}
      <div
        className={`absolute -inset-3 rounded-[2rem] bg-gradient-to-tr ${glowGradient} blur-xl pointer-events-none transition-all duration-400 ${
          isExpanded
            ? 'opacity-100 scale-108 blur-2xl'
            : 'opacity-50 dark:opacity-20 group-hover/card:opacity-85'
        }`}
      />

      {/* Solid Card Surface with crisp typography */}
      <div
        className={`relative h-full flex flex-col justify-between rounded-[22px] bg-white dark:bg-[#111827] border transition-all duration-300 ${
          isExpanded
            ? 'p-4 sm:p-5 border-blue-300/90 dark:border-blue-600/70 shadow-[0_24px_50px_rgba(1,93,228,0.2),0_8px_20px_rgba(0,0,0,0.08)]'
            : isFeatured
            ? 'p-3.5 border-blue-200/90 dark:border-blue-800/60 shadow-[0_12px_28px_rgba(1,93,228,0.1),0_1px_3px_rgba(0,0,0,0.03)]'
            : 'p-3.5 border-slate-100/90 dark:border-neutral-800 shadow-[0_10px_25px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.02)]'
        }`}
      >
        {/* Top Header: Customer Avatar with Google Badge, Name & Stars */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-1">
            <SkeletonImage
              src={review.avatarUrl}
              alt={review.author}
              skeletonClassName="rounded-full"
              containerClassName={`rounded-full transition-all duration-300 ${isExpanded ? 'w-12 h-12' : 'w-10 h-10'}`}
              className={`rounded-full object-cover ring-2 ring-slate-100 dark:ring-neutral-800 shadow-sm transition-all duration-300 ${
                isExpanded ? 'w-12 h-12 ring-3 ring-blue-100 dark:ring-blue-900/50' : 'w-10 h-10'
              }`}
              onError={(e) => {
                ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  review.author
                )}&background=015de4&color=fff&bold=true`
              }}
            />
          </div>

          <h3
            className={`font-bold text-[#111827] dark:text-white leading-tight ${
              isExpanded ? 'text-sm max-w-none' : 'text-xs truncate max-w-[190px]'
            }`}
          >
            {review.author}
          </h3>

          <StarRating rating={review.rating} size={isExpanded ? 12 : 11} />
        </div>

        {/* Elevated Speech Bubble Surface holding original complete review text */}
        <div
          className={`relative mt-1.5 rounded-xl bg-slate-50/95 dark:bg-[#1a2234] border border-slate-100 dark:border-neutral-800 text-center flex flex-col justify-between transition-all duration-300 ${
            isExpanded ? 'p-3.5 mt-2' : 'p-2.5'
          }`}
        >
          {/* Complete Review Text */}
          <p
            className={`text-[#1F1614] dark:text-[#F1F5F9] leading-relaxed font-normal italic transition-all duration-300 ${
              isExpanded
                ? 'text-xs leading-relaxed max-h-[160px] sm:max-h-[190px] overflow-y-auto pr-1'
                : 'text-[11px] leading-relaxed line-clamp-3'
            }`}
          >
            &ldquo;{review.text}&rdquo;
          </p>

          {/* Google Verified Link */}
          {isExpanded && (<div
            className='border-t border-slate-200/80 dark:border-neutral-700/50 flex items-center justify-between text-[#015de4] dark:text-blue-400 font-semibold transition-all duration-300 mt-2.5 pt-2 text-xs'
          >
            <span className="flex items-center gap-1">
              <GoogleIcon className='w-3 h-3' />
              <span>Verified on Google Maps</span>
            </span>
            <ExternalLink size={12} className="transition-transform group-hover/card:translate-x-0.5" />
          </div>)}
        </div>
      </div>
    </div>
  )
}

// =========================================================================
// MOBILE INSTANT PHOTO TINDER SWIPE STACK
// - Modeled after Instagram Instant / Polaroid photo stacks & Tinder swipe gestures
// - Swipable from ANY part of the card (top, center, text, bottom)
// - Direct 1:1 finger tracking without artificial rubber-band resistance
// - Card moves and tilts proportionally to user's swipe and leaves ONLY when released
// - Physics-based release: seeds spring with throw velocity
// - Thrown card automatically cycles to the back of the stack (infinite loop)
// - The next card behind smoothly lifts and expands into the top position
// =========================================================================
function MobileInstantPhotoCard({
  item,
  index,
  isTop,
  style,
  onDragStart,
  onDrag,
  onDragEnd,
  hasDraggedRef,
}: {
  item: (typeof REVIEW_ITEMS)[number]
  index: number
  isTop: boolean
  style?: React.CSSProperties | any
  onDragStart?: () => void
  onDrag?: (e: any, info: PanInfo) => void
  onDragEnd?: (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void
  hasDraggedRef?: React.MutableRefObject<boolean>
}) {
  return (
    <motion.div
      style={style}
      drag={isTop ? 'x' : false}
      dragDirectionLock={true}
      dragMomentum={false}
      dragElastic={0}
      onDragStart={isTop ? onDragStart : undefined}
      onDrag={isTop ? onDrag : undefined}
      onDragEnd={isTop ? onDragEnd : undefined}
      className={`absolute w-[88vw] max-w-[340px] select-none ${
        isTop ? 'cursor-grab active:cursor-grabbing z-30' : 'pointer-events-none'
      }`}
    >
      {/* Ambient Colored Aura behind card */}
      <div
        className={`absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr ${item.glowGradient} blur-xl pointer-events-none transition-opacity duration-300 ${
          isTop ? 'opacity-85 scale-105' : 'opacity-40'
        }`}
      />

      {/* Polaroid / Instant Photo Physical Frame */}
      <div className="relative rounded-[26px] bg-white dark:bg-[#111827] border-2 border-slate-200/90 dark:border-neutral-700/80 p-4 pb-3.5 shadow-[0_22px_45px_rgba(1,93,228,0.16),0_8px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden">
        {/* Customer Header & Avatar - pointer-events-none ensures drag works from anywhere */}
        <div className="flex flex-col items-center text-center mt-1 pointer-events-none select-none">
          <div className="relative mb-1">
            <SkeletonImage
              src={item.review.avatarUrl}
              alt={item.review.author}
              skeletonClassName="rounded-full"
              containerClassName="w-12 h-12 rounded-full"
              className="w-12 h-12 rounded-full object-cover ring-3 ring-blue-100 dark:ring-blue-900/50 shadow-sm"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  item.review.author
                )}&background=015de4&color=fff&bold=true`
              }}
            />
          </div>

          <h3 className="font-bold text-[#111827] dark:text-white text-sm leading-tight">
            {item.review.author}
          </h3>
          <div className="flex items-center gap-0.5 text-amber-400 mt-1 mb-1.5">
            <StarRating rating={item.review.rating} size={12} />
          </div>
        </div>

        {/* Expanded Speech Bubble Surface with Full Review Text */}
        <div className="relative mt-2.5 p-3.5 rounded-2xl bg-slate-50/95 dark:bg-[#1a2234] border border-slate-100 dark:border-neutral-800 text-center flex flex-col justify-between">
          <p className="text-[#1F1614] dark:text-[#F1F5F9] text-xs leading-relaxed font-normal italic select-none pointer-events-none">
            &ldquo;{item.review.text}&rdquo;
          </p>

          {/* Verified on Google Maps Pill Link */}
          <a
            href={item.review.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (hasDraggedRef?.current) {
                e.preventDefault()
              }
            }}
            className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-neutral-700/50 flex items-center justify-between text-[#015de4] dark:text-blue-400 font-semibold text-xs hover:underline cursor-pointer pointer-events-auto"
          >
            <span className="flex items-center gap-1 pointer-events-none">
              <GoogleIcon className="w-3 h-3" />
              <span>Verified on Google Maps</span>
            </span>
            <ExternalLink size={12} className="pointer-events-none" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function MobileInstantSwipeStack({ items }: { items: typeof REVIEW_ITEMS }) {
  // Queue of card indices: e.g. [0, 1, 2, 3, 4, 5]
  const [deck, setDeck] = useState(() => items.map((_, i) => i))
  const [isThrowing, setIsThrowing] = useState(false)
  const hasDraggedRef = useRef(false)

  const x = useMotionValue(0)
  // Direct proportional tilt: tracks finger displacement
  const rotate = useTransform(x, [-280, 280], [-22, 22])
  const opacity = useTransform(x, [-360, -220, 0, 220, 360], [0, 1, 1, 1, 0])

  // Behind cards dynamic lift & scale directly controlled by user's swipe
  const nextCardScale = useTransform(x, [-240, 0, 240], [1, 0.94, 1])
  const nextCardY = useTransform(x, [-240, 0, 240], [0, 14, 0])
  const nextCardRotate = useTransform(x, [-240, 0, 240], [0, 3.5, 0])
  const nextCardOpacity = useTransform(x, [-240, 0, 240], [1, 0.88, 1])

  const thirdCardScale = useTransform(x, [-240, 0, 240], [0.94, 0.88, 0.94])
  const thirdCardY = useTransform(x, [-240, 0, 240], [14, 28, 14])
  const thirdCardRotate = useTransform(x, [-240, 0, 240], [3.5, -3.5, 3.5])
  const thirdCardOpacity = useTransform(x, [-240, 0, 240], [0.88, 0.65, 0.88])

  // Throw active card off screen only upon release
  const throwCard = useCallback(
    (direction: 'left' | 'right', initialVelocity = 0) => {
      if (isThrowing) return
      setIsThrowing(true)
      const targetX = direction === 'right' ? 520 : -520
      const exitVelocity = initialVelocity !== 0 ? initialVelocity : direction === 'right' ? 600 : -600

      animate(x, targetX, {
        type: 'spring',
        stiffness: 260,
        damping: 24,
        velocity: exitVelocity,
        onComplete: () => {
          // Append the thrown card to the back of the deck (endless loop!)
          setDeck((prev) => [...prev.slice(1), prev[0]])
          x.set(0)
          setIsThrowing(false)
        },
      })
    },
    [isThrowing, x]
  )

  const handleDragStart = () => {
    hasDraggedRef.current = false
  }

  const handleDrag = (_: any, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 6) {
      hasDraggedRef.current = true
    }
  }

  // Card moves with user and leaves the screen ONLY when released
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (isThrowing) return
    const distance = info.offset.x
    const velocity = info.velocity.x

    // Threshold: dragged past 70px OR flicked with velocity > 300px/s
    const isDismiss = Math.abs(distance) > 70 || Math.abs(velocity) > 300

    if (isDismiss) {
      const direction = distance !== 0 ? (distance > 0 ? 'right' : 'left') : velocity > 0 ? 'right' : 'left'
      throwCard(direction, velocity)
    } else {
      // Snap back smoothly to center with spring physics
      animate(x, 0, {
        type: 'spring',
        stiffness: 420,
        damping: 28,
        velocity: velocity,
      })
    }

    setTimeout(() => {
      hasDraggedRef.current = false
    }, 120)
  }

  const topIndex = deck[0]
  const secondIndex = deck[1]
  const thirdIndex = deck[2]

  return (
    <div className="relative w-full flex flex-col items-center select-none py-2">
      {/* Micro-pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-blue-200/80 dark:border-neutral-700 text-[11px] font-bold text-[#015de4] dark:text-blue-400 shadow-xs mb-3.5">
        <GoogleIcon className="w-3.5 h-3.5" />
        <span>4.5 ★ ON GOOGLE MAPS</span>
      </div>

      {/* 3D Instant Photo Stack Stage */}
      <div className="relative w-full h-[460px] flex items-center justify-center overflow-visible">
        {/* 3rd Card: Deepest in Instant stack (peeking left at -3.5deg) */}
        {thirdIndex !== undefined && (
          <MobileInstantPhotoCard
            item={items[thirdIndex]}
            index={thirdIndex}
            isTop={false}
            style={{
              scale: thirdCardScale,
              y: thirdCardY,
              rotate: thirdCardRotate,
              opacity: thirdCardOpacity,
              zIndex: 10,
            }}
          />
        )}

        {/* 2nd Card: Middle in Instant stack (peeking right at +3.5deg) */}
        {secondIndex !== undefined && (
          <MobileInstantPhotoCard
            item={items[secondIndex]}
            index={secondIndex}
            isTop={false}
            style={{
              scale: nextCardScale,
              y: nextCardY,
              rotate: nextCardRotate,
              opacity: nextCardOpacity,
              zIndex: 20,
            }}
          />
        )}

        {/* 1st Card: Front expanded card (direct 1:1 draggable from ANY area) */}
        {topIndex !== undefined && (
          <MobileInstantPhotoCard
            item={items[topIndex]}
            index={topIndex}
            isTop={true}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            hasDraggedRef={hasDraggedRef}
            style={{
              x,
              rotate,
              opacity,
              zIndex: 30,
              touchAction: 'pan-y',
            }}
          />
        )}
      </div>

      {/* Tinder-Style Bottom Interactive Control Bar */}
      <div className="w-full max-w-[340px] mt-4 flex flex-col items-center gap-3 z-40">
        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5">
          {items.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === topIndex ? 22 : 6,
                backgroundColor: i === topIndex ? '#015de4' : '#cbd5e1',
              }}
              transition={{ duration: 0.25 }}
              className="h-1.5 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// =========================================================================
// DESKTOP REVOLVING CAROUSEL CONSTANTS & GHOST PLACEHOLDER
// - Revolve around an imaginary center (3D turntable physics from BestsellerRevolvingSlide1)
// - In-place card expansion with background blur when hovered
// - Spinning wheel continues spinning underneath with an "imaginary card" (ghost slot)
// - When unhovered, card smoothly flies back to its moving slot and continues spinning
// =========================================================================
const DESKTOP_RADIUS_X = 380
const DESKTOP_RADIUS_Y = 130
const RETURN_DURATION_MS = 550

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

interface ReturningCardState {
  index: number
  startX: number
  startY: number
  startTime: number
}

// Imaginary Ghost Card: Empty space placeholder that keeps revolving in the wheel below the blur
function ImaginaryGhostCard({
  scale,
  isBlurred,
  fadeOpacity = 1,
}: {
  scale: number
  isBlurred: boolean
  fadeOpacity?: number
}) {
  return (
    <div
      style={{
        width: 235,
        height: 250,
        opacity: fadeOpacity * 0.75,
        filter: isBlurred ? 'blur(3px)' : 'none',
        transform: `scale(${scale})`,
      }}
      className="rounded-[22px] border-2 border-dashed border-blue-400/50 dark:border-blue-400/40 bg-white/20 dark:bg-white/5 backdrop-blur-xs p-4 flex flex-col items-center justify-between shadow-[inset_0_2px_12px_rgba(1,93,228,0.12)] pointer-events-none select-none transition-all duration-300"
    >
      {/* Top placeholder: avatar silhouette & dashed badge */}
      <div className="flex flex-col items-center text-center w-full">
        <div className="w-10 h-10 rounded-full border border-dashed border-blue-300/60 dark:border-blue-500/40 bg-blue-50/50 dark:bg-blue-950/30 flex items-center justify-center mb-1 shadow-xs">
          <GoogleIcon className="w-3.5 h-3.5 opacity-60" />
        </div>
        <div className="w-20 h-2 rounded-full bg-slate-300/50 dark:bg-slate-700/50 my-1 animate-pulse" />
        <div className="flex gap-1 mt-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="w-2 h-2 rounded-full bg-amber-300/50 dark:bg-amber-400/30" />
          ))}
        </div>
      </div>

      {/* Middle speech bubble placeholder */}
      <div className="w-full rounded-xl border border-dashed border-blue-200/50 dark:border-blue-800/40 bg-white/40 dark:bg-slate-900/40 p-2.5 flex flex-col items-center justify-center gap-1.5 my-auto">
        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500/80 dark:text-blue-400/70">
          Viewing Review...
        </span>
        <div className="w-3/4 h-1.5 rounded-full bg-blue-200/50 dark:bg-blue-800/40" />
        <div className="w-1/2 h-1.5 rounded-full bg-blue-200/40 dark:bg-blue-800/30" />
      </div>

      {/* Bottom verified badge placeholder */}
      <div className="w-full flex items-center justify-center pt-1 border-t border-dashed border-blue-200/40 dark:border-blue-800/30">
        <span className="text-[9px] font-semibold text-blue-400/70 dark:text-blue-300/60">
          Slot Open
        </span>
      </div>
    </div>
  )
}

export default function GoogleReviewsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [frozenPos, setFrozenPos] = useState<{ x: number; y: number } | null>(null)
  const [returningCard, setReturningCard] = useState<ReturningCardState | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const isAnyHovered = hoveredIdx !== null

  // Fast access refs for RAF animation loop
  const returningCardRef = useRef<ReturningCardState | null>(null)
  const hoveredIdxRef = useRef<number | null>(null)
  const frozenPosRef = useRef<{ x: number; y: number } | null>(null)
  hoveredIdxRef.current = hoveredIdx
  frozenPosRef.current = frozenPos
  returningCardRef.current = returningCard

  // Desktop Revolving Physics (Identical physics model to BestsellerRevolvingSlide1)
  const [rotation, setRotation] = useState(0)
  const angleRef = useRef(0)
  const BASE_CRUISE_VELOCITY = 0.0055 // Increased steady cruising speed (approx 18-19s per full 360° turn)
  const velocityRef = useRef(BASE_CRUISE_VELOCITY)
  const isDraggingRef = useRef(false)
  const lastAngleRef = useRef(0)
  const lastPointerXRef = useRef(0)
  const lastPointerYRef = useRef(0)
  const lastTimeRef = useRef(0)
  const dragDistanceRef = useRef(0)
  const hasDraggedRef = useRef(false)
  const requestRef = useRef<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const isInViewRef = useRef(true)

  // Intersection Observer for performance
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Wheel interaction (horizontal trackpad scroll increases velocity)
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const handleNativeWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault()
        e.stopImmediatePropagation()
        e.stopPropagation()
        const directDelta = e.deltaX * 0.002
        angleRef.current += directDelta
        setRotation(angleRef.current)

        const intensity = Math.sign(e.deltaX) * Math.min(Math.abs(e.deltaX) * 0.00045, 0.035)
        velocityRef.current += intensity
        velocityRef.current = Math.max(Math.min(velocityRef.current, 0.075), -0.075)
      }
    }

    node.addEventListener('wheel', handleNativeWheel, { passive: false })
    return () => node.removeEventListener('wheel', handleNativeWheel)
  }, [])

  // Continuous animation loop:
  // The wheel CONTINUES SPINNING even when a card is expanded!
  // At the expanded card's slot, an imaginary ghost card revolves below the blur.
  const animate = useCallback(() => {
    if (isInViewRef.current && !isDraggingRef.current && !shouldReduceMotion) {
      angleRef.current += velocityRef.current

      const targetCruise = (Math.sign(velocityRef.current) || 1) * BASE_CRUISE_VELOCITY

      // Maintain steady cruising speed: never decelerate below BASE_CRUISE_VELOCITY
      // Wheel preserves constant speed even when hovering near or expanding a card
      if (Math.abs(velocityRef.current) > BASE_CRUISE_VELOCITY) {
        velocityRef.current = velocityRef.current * 0.985 + targetCruise * 0.015
      } else {
        velocityRef.current = targetCruise
      }

      // Check if returning card animation has completed
      if (returningCardRef.current) {
        const elapsed = performance.now() - returningCardRef.current.startTime
        if (elapsed >= RETURN_DURATION_MS) {
          returningCardRef.current = null
          setReturningCard(null)
        }
      }

      setRotation(angleRef.current)
    }

    requestRef.current = requestAnimationFrame(animate)
  }, [shouldReduceMotion])

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [animate])

  // Pointer drag handlers on turntable background
  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.interactive-review-card')) {
      return
    }
    isDraggingRef.current = true
    dragDistanceRef.current = 0
    hasDraggedRef.current = false
    lastPointerXRef.current = e.clientX
    lastPointerYRef.current = e.clientY
    lastTimeRef.current = performance.now()
    velocityRef.current = 0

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

    const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX)
    let dTheta = currentAngle - lastAngleRef.current
    if (dTheta > Math.PI) dTheta -= 2 * Math.PI
    if (dTheta < -Math.PI) dTheta += 2 * Math.PI

    const distFromCenter = Math.hypot(e.clientX - centerX, e.clientY - centerY)
    let angleDelta: number

    if (distFromCenter > 25) {
      angleDelta = -dTheta
    } else {
      angleDelta = deltaX * 0.0055
    }

    angleRef.current += angleDelta
    setRotation(angleRef.current)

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
    try {
      ;(e.target as HTMLElement).releasePointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }

    if (!hasDraggedRef.current || Math.abs(velocityRef.current) < BASE_CRUISE_VELOCITY) {
      velocityRef.current = (Math.sign(velocityRef.current) || 1) * BASE_CRUISE_VELOCITY
    } else {
      velocityRef.current = Math.max(Math.min(velocityRef.current, 0.075), -0.075)
    }

    setTimeout(() => {
      hasDraggedRef.current = false
    }, 80)
  }

  // Card Hover & Return Handlers
  const handleCardHover = (idx: number, currentX: number, currentY: number) => {
    if (isDraggingRef.current || hasDraggedRef.current) return

    // In-place expansion: keep the card at its current position, gently pulled slightly toward center so it never overflows
    const safeX = Math.max(-280, Math.min(280, currentX * 0.88))
    const safeY = Math.max(-90, Math.min(90, currentY * 0.88))

    setFrozenPos({ x: safeX, y: safeY })
    setHoveredIdx(idx)

    if (returningCardRef.current?.index === idx) {
      returningCardRef.current = null
      setReturningCard(null)
    }
  }

  const handleCardLeave = (idx: number) => {
    if (hoveredIdxRef.current === idx && frozenPosRef.current) {
      const returnState: ReturningCardState = {
        index: idx,
        startX: frozenPosRef.current.x,
        startY: frozenPosRef.current.y,
        startTime: performance.now(),
      }
      returningCardRef.current = returnState
      setReturningCard(returnState)
      setHoveredIdx(null)
      setFrozenPos(null)
    }
  }


  return (
    <section
      ref={sectionRef}
      id="customer-reviews"
      className="relative py-12 sm:py-16 lg:pt-8 lg:pb-12 overflow-visible select-none"
      aria-label="Google Customer Reviews"
      onMouseLeave={() => {
        if (hoveredIdx !== null) {
          handleCardLeave(hoveredIdx)
        }
      }}
    >
      {/* Ambient Pastel Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-5xl h-[520px] rounded-full bg-gradient-to-tr from-blue-200/25 via-pink-100/25 to-amber-100/25 dark:from-blue-950/20 dark:via-purple-950/15 dark:to-neutral-900/0 blur-3xl pointer-events-none" />

      {/* Dimming & Ambient Backdrop Layer when any card is expanded (Desktop only) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isAnyHovered && !shouldReduceMotion ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="hidden lg:block absolute inset-0 bg-white/30 dark:bg-black/35 backdrop-blur-[2px] pointer-events-none z-20"
      />

      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          animate={{
            filter: isAnyHovered && !shouldReduceMotion ? 'blur(3px)' : 'blur(0px)',
            opacity: isAnyHovered && !shouldReduceMotion ? 0.4 : 1,
          }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-2 transition-all duration-300"
        >
          <h2
            className="text-3xl sm:text-4xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-[1.12]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            What Our Customers Say
          </h2>

          <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light mt-2.5 leading-relaxed">
            Every sweet moment is made better by your kind words.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* DESKTOP VIEW (>= 1024px): 3D Revolving Turntable Carousel                 */}
        {/* Revolves around imaginary centre (like BestsellerRevolvingSlide1)         */}
        {/* When hovered: in-place card expansion, background blur, wheel keeps       */}
        {/* spinning below with an imaginary card (ghost slot).                       */}
        {/* When released: card smoothly flies back to moving slot and continues.     */}
        {/* ========================================================================= */}
        <div
          ref={carouselRef}
          className="hidden lg:flex relative w-full h-[520px] max-w-6xl mx-auto -mt-4 items-center justify-center cursor-grab active:cursor-grabbing select-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onMouseLeave={() => {
            if (hoveredIdx !== null) {
              handleCardLeave(hoveredIdx)
            }
          }}
        >
          {/* 3D Platform Pedestal Ring under the Orbit */}
          <div
            className={`absolute w-[720px] h-[260px] rounded-[100%] border-2 border-blue-200/50 dark:border-blue-900/40 bg-white/30 dark:bg-white/5 backdrop-blur-xs shadow-[0_24px_50px_rgba(1,93,228,0.1)] pointer-events-none transition-all duration-300 ${
              isAnyHovered ? 'filter blur-[3px] opacity-40' : 'opacity-100'
            }`}
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%) rotateX(-10deg)',
            }}
          >
            <div className="absolute inset-4 rounded-[100%] border border-dashed border-blue-300/40 dark:border-blue-800/40" />
          </div>

          {/* Center Turntable Anchor (The Imaginary Centre) */}
          <div
            className={`z-100 absolute pointer-events-none flex items-center justify-center gap-2 transition-all duration-300 ${
              isAnyHovered ? 'filter blur-[3px] opacity-30' : 'opacity-85'
            }`}
            style={{
              left: '50%',
              top: '48%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Center Brand Crest & Glow */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500/10 via-pink-400/10 to-amber-300/15 dark:from-blue-600/20 dark:to-purple-600/20 backdrop-blur-md border border-white/60 dark:border-white/10 flex items-center justify-center shadow-lg shrink-0">
              <GoogleIcon className="w-5 h-5 drop-shadow-sm" />
            </div>
            <span className="text-[11px] font-black tracking-wider uppercase text-blue-600 dark:text-blue-400 whitespace-nowrap">
              4.5 ★ Rating
            </span>
          </div>

          {/* Orbiting Review Cards Container */}
          <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
            {REVIEW_ITEMS.map((item, idx) => {
              const numItems = REVIEW_ITEMS.length
              const itemAngle = rotation + (idx * 2 * Math.PI) / numItems

              const slotX = Math.sin(itemAngle) * DESKTOP_RADIUS_X
              const slotY = Math.cos(itemAngle) * DESKTOP_RADIUS_Y

              const depth = Math.cos(itemAngle)
              const normalizedDepth = (depth + 1) / 2

              const slotScale = 0.82 + normalizedDepth * 0.22
              const slotZIndex = Math.round(normalizedDepth * 30) + 10

              const isThisHovered = hoveredIdx === idx
              const isThisReturning = returningCard?.index === idx
              const isOther = isAnyHovered && !isThisHovered

              // Compute position and presentation for card
              let cardX = slotX
              let cardY = slotY
              let cardWidth = 235
              let cardScale = slotScale
              let cardZIndex = slotZIndex
              let cardFilter = isOther && !shouldReduceMotion ? 'blur(4px)' : 'none'
              let cardOpacity = isOther && !shouldReduceMotion ? 0.35 : 0.85 + normalizedDepth * 0.15
              let isExpanded = false
              let showImaginaryGhost = false
              let ghostOpacity = 1

              if (isThisHovered && frozenPos) {
                // Card is frozen in-place where it expanded!
                cardX = frozenPos.x
                cardY = frozenPos.y
                cardWidth = 360
                cardScale = 1.04
                cardZIndex = 100 // Above blur and all other cards
                cardFilter = 'none'
                cardOpacity = 1
                isExpanded = true
                showImaginaryGhost = true // Wheel keeps spinning with imaginary card below!
                ghostOpacity = 1
              } else if (isThisReturning && returningCard) {
                // Card is smoothly flying from frozen position back into its moving orbital slot!
                const elapsed = performance.now() - returningCard.startTime
                const p = Math.min(1, Math.max(0, elapsed / RETURN_DURATION_MS))
                const e = easeOutCubic(p)

                cardX = (1 - e) * returningCard.startX + e * slotX
                cardY = (1 - e) * returningCard.startY + e * slotY
                cardWidth = (1 - e) * 360 + e * 235
                cardScale = (1 - e) * 1.04 + e * slotScale
                cardZIndex = 90
                cardFilter = 'none'
                cardOpacity = 1
                isExpanded = false
                showImaginaryGhost = true
                ghostOpacity = 1 - e // Ghost fades out as card lands back in slot!
              }

              return (
                <div key={item.review.id} className="contents">
                  {/* 1. Imaginary Card (Ghost Slot) on the Spinning Wheel */}
                  {showImaginaryGhost && (
                    <div
                      className="absolute pointer-events-none transition-opacity will-change-transform z-20"
                      style={{
                        left: '50%',
                        top: '50%',
                        transform: `translate(calc(-50% + ${slotX}px), calc(-50% + ${slotY}px))`,
                        zIndex: slotZIndex,
                      }}
                    >
                      <ImaginaryGhostCard
                        scale={slotScale}
                        isBlurred={!shouldReduceMotion}
                        fadeOpacity={ghostOpacity}
                      />
                    </div>
                  )}

                  {/* 2. Real Review Card */}
                  <div
                    onMouseEnter={() => handleCardHover(idx, slotX, slotY)}
                    onMouseLeave={() => handleCardLeave(idx)}
                    onClick={(e) => {
                      if (hasDraggedRef.current) {
                        e.preventDefault()
                      }
                    }}
                    className={`interactive-review-card absolute cursor-pointer will-change-transform pointer-events-auto ${
                      isThisHovered ? 'z-50' : isOther ? 'pointer-events-none' : 'z-10'
                    }`}
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${cardX}px), calc(-50% + ${cardY}px)) scale(${cardScale})`,
                      width: `${cardWidth}px`,
                      zIndex: cardZIndex,
                      filter: cardFilter,
                      opacity: cardOpacity,
                      transition: isThisHovered
                        ? 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease'
                        : isThisReturning
                        ? 'none'
                        : 'width 0.3s ease, filter 0.3s ease, opacity 0.3s ease',
                    }}
                  >
                    <a
                      href={item.review.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full w-full"
                    >
                      <ReviewCardInner
                        review={item.review}
                        glowGradient={item.glowGradient}
                        isFeatured={item.isFeatured}
                        isExpanded={isExpanded}
                      />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE VIEW (< 1024px): Instagram Instant Photo Tinder Swipe Stack        */}
        {/* ========================================================================= */}
        <div className="block lg:hidden relative w-full mt-2">
          <MobileInstantSwipeStack items={REVIEW_ITEMS} />
        </div>

        {/* Understated Google Attribution & Maps Link */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          animate={{
            filter: isAnyHovered && !shouldReduceMotion ? 'blur(3px)' : 'blur(0px)',
            opacity: isAnyHovered && !shouldReduceMotion ? 0.4 : 1,
          }}
          className="mt-10 sm:mt-12 lg:mt-3 text-center flex flex-col items-center justify-center space-y-2.5 transition-all duration-300"
        >
          <a
            href="https://www.google.com/maps/place/Happy+Beginning/@13.0807658,80.1786105,17z/data=!4m8!3m7!1s0x3a5263cb41b69a0b:0x60595b66705d66da!8m2!3d13.0807658!4d80.1811854!9m1!1b1!16s%2Fg%2F11z3lpb039!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#015de4] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition-colors"
          >
            <span>Read more reviews on Google</span>
            <ArrowRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
