import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ArrowRight, ExternalLink } from 'lucide-react'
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

// Keep carousel state still while it is outside the viewport.
// This prevents off-screen slide changes from repeatedly changing page height.
function useCarouselVisibility(ref: React.RefObject<HTMLElement | null>) {
  const [isInView, setIsInView] = useState(false)
  const [isDocumentVisible, setIsDocumentVisible] = useState(
    typeof document === 'undefined' ? false : document.visibilityState === 'visible'
  )

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.12),
      { threshold: [0, 0.12, 0.25] }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  return isInView && isDocumentVisible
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
  desktopFullContent?: boolean
}

function ReviewCardInner({
  review,
  glowGradient,
  isFeatured = false,
  isExpanded = false,
  desktopFullContent = false,
}: CardInnerProps) {
  return (
    <div className="relative group/card w-full">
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
        className={`relative ${desktopFullContent ? 'h-auto min-h-0 justify-start gap-2.5 p-3.5' : 'h-full justify-between p-3.5'} flex flex-col rounded-[24px] border transition-[box-shadow,border-color,background-color] duration-300 ${
          desktopFullContent
            ? 'bg-white/82 dark:bg-slate-900/82 backdrop-blur-2xl border-white/90 dark:border-blue-400/25 shadow-[0_18px_46px_rgba(1,93,228,0.13),inset_0_1px_0_rgba(255,255,255,0.85)]'
            : isExpanded
            ? 'p-4 sm:p-5 bg-white dark:bg-[#111827] border-blue-300/90 dark:border-blue-600/70 shadow-[0_24px_50px_rgba(1,93,228,0.2),0_8px_20px_rgba(0,0,0,0.08)]'
            : isFeatured
            ? 'bg-white dark:bg-[#111827] border-blue-200/90 dark:border-blue-800/60 shadow-[0_12px_28px_rgba(1,93,228,0.1),0_1px_3px_rgba(0,0,0,0.03)]'
            : 'bg-white dark:bg-[#111827] border-slate-100/90 dark:border-neutral-800 shadow-[0_10px_25px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.02)]'
        }`}
      >
        {/* Top Header: Customer Avatar with Google Badge, Name & Stars */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-1">
            <SkeletonImage
              src={review.avatarUrl}
              alt={review.author}
              skeletonClassName="rounded-full"
              containerClassName={`rounded-full transition-all duration-300 ${desktopFullContent ? 'w-10 h-10' : isExpanded ? 'w-12 h-12' : 'w-10 h-10'}`}
              className={`rounded-full object-cover ring-2 ring-slate-100 dark:ring-neutral-800 shadow-sm transition-all duration-300 ${
                desktopFullContent ? 'w-10 h-10 ring-2 ring-[#E8F1FF] dark:ring-blue-900/50' : isExpanded ? 'w-12 h-12 ring-3 ring-blue-100 dark:ring-blue-900/50' : 'w-10 h-10'
              }`}
              onError={(e) => {
                ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  review.author
                )}&background=015de4&color=fff&bold=true`
              }}
            />
            {desktopFullContent && (
              <span className="absolute -right-1 -bottom-1 w-[19px] h-[19px] rounded-full bg-white border border-white shadow-md flex items-center justify-center">
                <GoogleIcon className="w-[13px] h-[13px]" />
              </span>
            )}
          </div>

          <h3
            className={`font-bold text-[#111827] dark:text-white leading-tight ${
              desktopFullContent ? 'text-[12px] max-w-none' : isExpanded ? 'text-sm max-w-none' : 'text-xs truncate max-w-[190px]'
            }`}
          >
            {review.author}
          </h3>

          <StarRating rating={review.rating} size={desktopFullContent ? 11 : isExpanded ? 12 : 11} />
        </div>

        {/* Elevated Speech Bubble Surface holding original complete review text */}
        <div
          className={`relative mt-1.5 rounded-xl bg-slate-50/95 dark:bg-[#1a2234] border border-slate-100 dark:border-neutral-800 text-center flex flex-col justify-start transition-all duration-300 ${
            desktopFullContent ? 'p-3 rounded-2xl bg-gradient-to-br from-[#FFF8ED]/90 via-white/85 to-[#E8F1FF]/80 dark:from-slate-800/90 dark:via-slate-800/80 dark:to-blue-950/60 border-white/90 dark:border-white/10' : isExpanded ? 'p-3.5 mt-2' : 'p-2.5'
          }`}
        >
          {/* Complete Review Text */}
          <p
            className={`text-[#1F1614] dark:text-[#F1F5F9] leading-relaxed font-normal italic transition-all duration-300 ${
              desktopFullContent
                ? 'w-full text-center text-[12px] leading-[1.55] text-[#49352D] dark:text-slate-100'
                : isExpanded
                ? 'text-xs leading-relaxed max-h-none overflow-visible pr-1'
                : 'text-[11px] leading-relaxed line-clamp-3'
            }`}
            style={desktopFullContent ? { overflowWrap: 'break-word' } : undefined}
          >
            &ldquo;{review.text}&rdquo;
          </p>

        </div>
      </div>
    </div>
  )
}

// =========================================================================
// MOBILE SIMPLE AUTO-ROTATING REVIEW CAROUSEL
// - One review at a time; no swipe/drag required
// - Automatically advances with simple previous/next and pagination controls
// - Full review text remains visible; card height follows its content
// =========================================================================
function MobileInstantSwipeStack({ items }: { items: typeof REVIEW_ITEMS }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const isCarouselVisible = useCarouselVisibility(carouselRef)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const suppressClickRef = useRef(false)
  const suppressClickTimerRef = useRef<number | null>(null)
  const activeItem = items[activeIndex]

  const move = useCallback((step: number) => {
    setActiveIndex((current) => (current + step + items.length) % items.length)
  }, [items.length])

  const handleCardPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' || (event.target as HTMLElement).closest('a, button')) return
    pointerStartRef.current = { x: event.clientX, y: event.clientY }
    setIsPaused(true)
  }

  const handleCardPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return

    const deltaX = event.clientX - pointerStartRef.current.x
    const deltaY = event.clientY - pointerStartRef.current.y
    const isHorizontalSwipe = Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2

    if (isHorizontalSwipe) {
      move(deltaX < 0 ? 1 : -1)
      suppressClickRef.current = true
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current)
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false
        suppressClickTimerRef.current = null
      }, 350)
    }

    pointerStartRef.current = null
    setIsPaused(false)
  }

  const handleCardPointerCancel = () => {
    pointerStartRef.current = null
    setIsPaused(false)
  }

  useEffect(() => {
    return () => {
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isPaused || !isCarouselVisible || items.length < 2) return
    const timer = window.setInterval(() => move(1), 5600)
    return () => window.clearInterval(timer)
  }, [isPaused, isCarouselVisible, items.length, move])

  return (
    <div
      ref={carouselRef}
      className="relative mx-auto flex w-full max-w-[440px] flex-col items-center px-1 pb-1 pt-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#015DE4]/10 bg-white/85 px-3.5 py-1.5 shadow-[0_5px_18px_rgba(1,93,228,0.07)] backdrop-blur-xl dark:border-blue-900/50 dark:bg-slate-900/85">
        <GoogleIcon className="h-4 w-4" />
        <span className="text-[11px] font-extrabold tracking-wide text-[#015DE4] dark:text-blue-300">4.6 / 5</span>
        <span className="h-3 w-px bg-[#015DE4]/15" />
        <span className="text-[10px] font-semibold text-[#806D63] dark:text-slate-300">Rated by our customers</span>
      </div>

      <div className="relative w-full">
        <div className={`pointer-events-none absolute -inset-2 rounded-[30px] bg-gradient-to-br ${activeItem.glowGradient} opacity-60 blur-2xl`} />
        <div
          className="relative overflow-hidden rounded-[26px] border border-white/90 bg-gradient-to-br from-[#FFF8ED]/95 via-white to-[#E8F1FF]/90 p-4 shadow-[0_18px_45px_rgba(1,93,228,0.12),0_5px_16px_rgba(84,51,33,0.06)] dark:border-blue-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/80 sm:p-5"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={handleCardPointerDown}
          onPointerUp={handleCardPointerUp}
          onPointerCancel={handleCardPointerCancel}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.review.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-2 h-12 w-12 overflow-visible rounded-full border-[3px] border-white shadow-md dark:border-slate-700">
                  <SkeletonImage
                    src={activeItem.review.avatarUrl}
                    alt={activeItem.review.author}
                    skeletonClassName="rounded-full"
                    containerClassName="h-full w-full rounded-full"
                    className="h-full w-full rounded-full object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        activeItem.review.author
                      )}&background=015de4&color=fff&bold=true`
                    }}
                  />
                  <span className="absolute -bottom-0.5 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-white bg-white shadow-sm dark:border-slate-800">
                    <GoogleIcon className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="text-sm font-extrabold leading-tight text-[#39251F] dark:text-white">
                  {activeItem.review.author}
                </h3>
                <StarRating rating={activeItem.review.rating} size={13} />
              </div>

              <div className="mt-2 rounded-[18px] border border-white/90 bg-white/65 px-4 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-slate-700/70 dark:bg-slate-800/65">
                <p className="text-[13px] font-medium italic leading-[1.7] text-[#49352D] dark:text-slate-100 [overflow-wrap:anywhere]">
                  <span className="mr-1 inline-block align-[-0.18em] font-serif text-[30px] font-bold not-italic leading-none text-[#FFB6C8]">“</span>{activeItem.review.text}
                </p>
              </div>

              <a
                href={activeItem.review.googleReviewUrl || GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  if (suppressClickRef.current) {
                    event.preventDefault()
                    event.stopPropagation()
                  }
                }}
                className="mt-3 inline-flex items-center justify-center gap-1.5 self-center rounded-full border border-[#015DE4]/15 bg-white/85 px-3.5 py-2 text-[11px] font-bold text-[#015DE4] shadow-sm transition-colors hover:bg-[#E8F1FF] dark:bg-slate-900/80 dark:text-blue-300"
              >
                <GoogleIcon className="h-3.5 w-3.5" />
                Read this review
                <ExternalLink size={11} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex w-full items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous review"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#015DE4]/15 bg-white/90 text-[#015DE4] shadow-sm transition-all active:scale-95 dark:bg-slate-900 dark:text-blue-300"
        >
          <ArrowRight size={15} className="rotate-180" />
        </button>

        <div className="flex items-center justify-center gap-1.5">
          {items.map((item, index) => (
            <button
              key={item.review.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show review ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-6 bg-[#015DE4]' : 'w-1.5 bg-[#015DE4]/25'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next review"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#015DE4]/15 bg-white/90 text-[#015DE4] shadow-sm transition-all active:scale-95 dark:bg-slate-900 dark:text-blue-300"
        >
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}

// =========================================================================
// DESKTOP FIVE-CARD FOCUS CAROUSEL
// =========================================================================
const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Happy+Beginning/@13.0807658,80.1786105,17z/data=!4m8!3m7!1s0x3a5263cb41b69a0b:0x60595b66705d66da!8m2!3d13.0807658!4d80.1811854!9m1!1b1!16s%2Fg%2F11z3lpb039!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D'

function DesktopFocusCarousel({ items }: { items: typeof REVIEW_ITEMS }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const isCarouselVisible = useCarouselVisibility(stageRef)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const wheelLockRef = useRef(false)
  const wheelUnlockTimerRef = useRef<number | null>(null)

  const activeItem = items[activeIndex]
  const review = activeItem.review
  const reviewLength = review.text?.length ?? 0
  const quoteTextSize =
    reviewLength > 420
      ? 'text-[18px] xl:text-[19px]'
      : reviewLength > 300
        ? 'text-[19px] xl:text-[21px]'
        : reviewLength > 200
          ? 'text-[21px] xl:text-[23px]'
          : 'text-[23px] xl:text-[27px]'

  const move = useCallback((step: number) => {
    setActiveIndex((current) => (current + step + items.length) % items.length)
  }, [items.length])

  useEffect(() => {
    if (isPaused || !isCarouselVisible) return
    const timer = window.setInterval(() => move(1), 6200)
    return () => window.clearInterval(timer)
  }, [isPaused, isCarouselVisible, move])

  useEffect(() => {
    const node = stageRef.current
    if (!node) return

    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) >= Math.abs(event.deltaY) ? event.deltaX : 0
      if (Math.abs(delta) < 8) return
      event.preventDefault()
      if (wheelLockRef.current) return

      wheelLockRef.current = true
      move(delta > 0 ? 1 : -1)
      wheelUnlockTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false
        wheelUnlockTimerRef.current = null
      }, 850)
    }

    node.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      node.removeEventListener('wheel', onWheel)
      if (wheelUnlockTimerRef.current !== null) window.clearTimeout(wheelUnlockTimerRef.current)
    }
  }, [move])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return
    pointerStartRef.current = { x: event.clientX, y: event.clientY }
    setIsPaused(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return
    const dx = event.clientX - pointerStartRef.current.x
    const dy = event.clientY - pointerStartRef.current.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      move(dx < 0 ? 1 : -1)
    }
    pointerStartRef.current = null
    setIsPaused(false)
  }

  return (
    <div
      ref={stageRef}
      className="hidden lg:block w-full max-w-[1120px] mx-auto mt-2"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!pointerStartRef.current) setIsPaused(false)
      }}
      aria-label="Customer testimonials. Use the arrows, drag, or horizontal trackpad gestures to browse."
    >
      <div className="relative overflow-hidden rounded-[34px] border border-white/80 bg-gradient-to-br from-[#FFF8ED] via-white to-[#E8F1FF] p-7 xl:p-8 shadow-[0_28px_80px_rgba(84,51,33,0.10)]">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#FFB6C8]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#015DE4]/10 blur-3xl" />
        <div className="relative grid grid-cols-[minmax(0,1fr)_250px] items-center gap-10 xl:gap-14">
          <div className="min-w-0">
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#015DE4] text-white shadow-[0_8px_20px_rgba(1,93,228,0.22)]">
                <Star size={18} fill="currentColor" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#015DE4]">A little love from our customers</p>
                <p className="mt-0.5 text-xs text-[#806D63]">Real words. Sweet moments. Happy beginnings.</p>
              </div>
            </div>

            <div className="relative min-h-[200px] xl:min-h-[220px] flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full flex flex-col justify-center py-2"
                >
                  <div className="mb-[-20px] select-none font-serif text-[76px] leading-[0.65] text-[#FFB6C8]">“</div>
                  <blockquote className={`max-w-[760px] ${quoteTextSize} font-medium leading-[1.48] tracking-[-0.025em] text-[#49352D] break-words`}>
                    {review.text}
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-[#015DE4]/10 pt-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-[3px] border-white shadow-md">
                  <SkeletonImage
                    src={review.avatarUrl}
                    alt={review.author}
                    skeletonClassName="rounded-full"
                    containerClassName="h-full w-full rounded-full"
                    className="h-full w-full rounded-full object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        review.author
                      )}&background=015de4&color=fff&bold=true`
                    }}
                  />
                  <span className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-white">
                    <GoogleIcon className="h-3 w-3" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#39251F]">{review.author}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <StarRating rating={review.rating} size={12} />
                    <span className="text-[10px] font-semibold text-[#9A786B]">Google review</span>
                  </div>
                </div>
              </div>

              <a
                href={review.googleReviewUrl || GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#015DE4]/15 bg-white/80 px-4 py-2.5 text-xs font-bold text-[#015DE4] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                Read on Google
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <aside className="relative flex flex-col items-center justify-center border-l border-[#015DE4]/10 pl-8 text-center">
            <div className="mb-4 flex h-[76px] w-[76px] items-center justify-center rounded-[26px] border border-white bg-white/80 shadow-[0_12px_32px_rgba(1,93,228,0.10)]">
              <GoogleIcon className="h-10 w-10" />
            </div>
            <p className="text-5xl font-black tracking-tight text-[#015DE4]">4.6</p>
            <p className="mt-1 text-sm font-bold text-[#49352D]">out of 5 on Google</p>
            <div className="mt-2 flex items-center justify-center gap-1" aria-label="Rated 4.6 out of 5">
              <StarRating rating={5} size={16} />
            </div>
            <p className="mt-3 max-w-[190px] text-xs leading-relaxed text-[#806D63]">
              A sweet rating, made possible by you.
            </p>
            <div className="mt-7 flex items-center gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#015DE4]/15 bg-white/80 text-[#015DE4] transition-all hover:bg-[#015DE4] hover:text-white"
              >
                <ArrowRight size={16} className="rotate-180" />
              </button>
              <div className="flex items-center gap-1.5 px-1">
                {items.map((item, index) => (
                  <button
                    key={item.review.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show review ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? 'w-7 bg-[#015DE4]' : 'w-2 bg-[#015DE4]/20 hover:bg-[#015DE4]/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#015DE4]/15 bg-white/80 text-[#015DE4] transition-all hover:bg-[#015DE4] hover:text-white"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default function GoogleReviewsSection() {
  return (
    <section
      id="customer-reviews"
      className="relative py-12 sm:py-16 lg:pt-8 lg:pb-12 overflow-visible select-none"
      aria-label="Google Customer Reviews"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_48%,rgba(1,93,228,0.055),transparent_58%),radial-gradient(ellipse_at_78%_38%,rgba(255,182,200,0.13),transparent_34%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-1"
        >
          <h2
            className="text-4xl sm:text-4xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight leading-[1.12]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            What Our Customers Say
          </h2>
          <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light mt-2.5 leading-relaxed">
            Every sweet moment is made better by your kind words.
          </p>
          <p className="mt-4 text-2xl sm:text-2xl lg:text-[46px] font-black tracking-tight text-[#015DE4] dark:text-blue-300">
            10,000+ Happy Customers
          </p>
        </motion.div>

        <DesktopFocusCarousel items={REVIEW_ITEMS} />

        {/* Mobile view: existing Tinder-style swipe stack kept intact */}
        <div className="block lg:hidden relative w-full mt-[-30px]">
          <MobileInstantSwipeStack items={REVIEW_ITEMS} />
        </div>

        {/* Google reviews callout moved to the bottom of the section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex justify-center mt-4 sm:mt-5 px-2"
        >
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#015DE4]/15 bg-white/75 dark:bg-slate-900/70 backdrop-blur-xl shadow-[0_8px_24px_rgba(1,93,228,0.10)] text-[#015DE4] dark:text-blue-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(1,93,228,0.16)] active:scale-95 transition-all max-w-full"
          >
            <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.04em] whitespace-nowrap">
              150+ VERIFIED REVIEWS FROM
            </span>
            <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white px-2 py-0.5 sm:py-1 shadow-sm shrink-0">
              <GoogleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-[11px] sm:text-xs font-bold text-[#4B5563]">Google</span>
            </span>
            <ArrowRight size={13} className="shrink-0" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
