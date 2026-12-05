import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'
import { Heart, ShieldCheck, Sparkles, ArrowUpRight, Flame, Smile } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

function AnimatedCounter({
  target,
  suffix = '',
  duration = 1800,
}: {
  target: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px 80px 0px' })

  useEffect(() => {
    if (!isInView) return

    let startTimestamp: number | null = null
    const startValue = 1
    let animationFrameId: number

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(startValue + (target - startValue) * easedProgress))

      if (progress < 1) animationFrameId = requestAnimationFrame(step)
      else setCount(target)
    }

    animationFrameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isInView, target, duration])

  return (
    <div
      ref={ref}
      className="inline-block text-3xl sm:text-4xl font-extrabold leading-none text-[#015de4] dark:text-[#3b82f6] tabular-nums"
      style={{ fontFamily: 'var(--font-heading)', fontVariantNumeric: 'tabular-nums' }}
    >
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export default function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hasPlayedRef = useRef(false)
  const playPendingRef = useRef(false)
  const inViewRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [showEndFrame, setShowEndFrame] = useState(false)

  const attemptPlay = () => {
    const video = videoRef.current
    if (hasPlayedRef.current || playPendingRef.current || !inViewRef.current || !video) return

    playPendingRef.current = true
    let playPromise: Promise<void> | undefined
    try {
      playPromise = video.play()
    } catch {
      playPendingRef.current = false
      return
    }

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          playPendingRef.current = false
          hasPlayedRef.current = true
          if (timerRef.current) clearTimeout(timerRef.current)
          setShowEndFrame(false)
        })
        .catch(() => {
          playPendingRef.current = false
        })
    } else {
      playPendingRef.current = false
    }
  }

  const handleVideoReady = () => attemptPlay()
  const handleVideoPlaying = () => {
    playPendingRef.current = false
    hasPlayedRef.current = true
    if (timerRef.current) clearTimeout(timerRef.current)
    setShowEndFrame(false)
  }

  const handleViewportEnter = () => {
    inViewRef.current = true
    if (hasPlayedRef.current) return
    if (!timerRef.current) {
      timerRef.current = setTimeout(() => {
        if (!hasPlayedRef.current) setShowEndFrame(true)
      }, 3000)
    }
    attemptPlay()
  }

  useEffect(() => {
    const handleUserInteraction = () => {
      if (!hasPlayedRef.current && inViewRef.current) attemptPlay()
    }
    window.addEventListener('touchstart', handleUserInteraction, { passive: true })
    window.addEventListener('click', handleUserInteraction)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      window.removeEventListener('touchstart', handleUserInteraction)
      window.removeEventListener('click', handleUserInteraction)
    }
  }, [])

  return (
    <section id="about" className="relative scroll-mt-16 py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero: exact copy from About.md */}
        <div className="mx-auto flex min-h-[calc(100dvh-15rem)] max-w-4xl flex-col px-2 pb-8 pt-12 text-center sm:min-h-[calc(100dvh-15rem)] sm:px-4 sm:pt-4">
          <div className="mb-5 inline-flex items-center self-center gap-2 rounded-full border border-blue-200/60 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#015de4] shadow-sm backdrop-blur dark:border-blue-900/40 dark:bg-neutral-900/80 dark:text-blue-400 sm:text-xs">
            <Sparkles size={14} className="text-[#F59E0B]" />
            Started at 19. Never gave up.
          </div>

          <h2
            className="text-[2.5rem] font-black leading-[1.02] tracking-tight text-[#1E100D] dark:text-white sm:text-6xl lg:text-7xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            He started at 19.
            <span className="block">He failed.</span>
            <span className="block text-[#015de4] dark:text-[#60A5FA]">He stayed.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-7 text-[#3E2F2C] dark:text-slate-300 sm:text-base sm:leading-8">
            The story of a mother, a son and a sweet start. Told from Mogappair East, Chennai.
          </p>

          <div className="pointer-events-none relative left-1/2 mt-auto w-screen -translate-x-1/2 overflow-hidden pt-16 sm:pt-2 leading-none select-none">
            <img
              src="/assets/hb/wave-divider.svg"
              alt=""
              className="block h-16 w-full object-cover opacity-85 sm:h-32"
            />
          </div>
        </div>


        {/* Video remains in its original left column (hidden for now); story is centered */}
        <div className="mb-14 grid grid-cols-1 items-stretch gap-8 lg:mb-16 lg:grid-cols-12 lg:gap-12">
          <div className="hidden w-full lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full justify-center"
              >
                <div className="group relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border-2 border-white/90 bg-neutral-950/20 shadow-2xl backdrop-blur-sm dark:border-white/10 sm:max-w-md lg:max-w-full">
                  <motion.video
                    ref={videoRef}
                    aria-label="Hari Haran and his mother Ambika, founders of Happy Beginning, in Mogappair East, Chennai"
                    muted
                    playsInline
                    autoPlay
                    preload="auto"
                    poster="/assets/about/starting_frame.webp"
                    viewport={{ amount: 0.5, once: true }}
                    onViewportEnter={handleViewportEnter}
                    onLoadedData={handleVideoReady}
                    onCanPlay={handleVideoReady}
                    onCanPlayThrough={handleVideoReady}
                    onPlaying={handleVideoPlaying}
                    className="pointer-events-none h-full w-full select-none rounded-3xl object-cover opacity-100 transition-opacity duration-300"
                  >
                    <source src="/assets/about/founders_meeting.mp4" type="video/mp4" />
                  </motion.video>
                  <img
                    src="/assets/about/ending_frame.webp"
                    alt="Hari Haran and Ambika, founders of Happy Beginning"
                    className={`pointer-events-none absolute inset-0 h-full w-full select-none rounded-3xl object-cover transition-opacity duration-500 ${showEndFrame ? 'opacity-100' : 'opacity-0'}`}
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20" />
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 mx-auto w-full max-w-4xl lg:col-span-12"
          >
            <article className="relative overflow-hidden rounded-[28px] border border-white/90 bg-gradient-to-br from-[#FFFDF9]/95 via-white/95 to-[#F3F8FF]/95 p-6 shadow-[0_20px_60px_-15px_rgba(30,16,13,0.12),0_4px_20px_-4px_rgba(1,93,228,0.07)] ring-1 ring-inset ring-white/80 backdrop-blur-2xl dark:border-white/10 dark:from-[#0e1936]/95 dark:via-[#0b142d]/95 dark:to-[#09132e]/95 dark:ring-white/5 sm:rounded-3xl sm:p-10 lg:px-14 lg:py-12">
              {/* Soft Ambient Corner Glows */}
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FEF3C7]/45 blur-3xl dark:bg-amber-500/5" />
              <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#DCEBFF]/55 blur-3xl dark:bg-blue-500/10" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#FFE5EC]/50 blur-3xl dark:bg-rose-500/10" />

              <div className="relative space-y-4 sm:space-y-4">
                {/* Story Header */}
                <header className="space-y-3 text-center">
                  <h3
                    className="text-3xl font-black leading-[1.12] tracking-tight text-[#1E100D] dark:text-white sm:text-4xl lg:text-[2.65rem]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    The Story Behind{' '}
                    <span className="text-[#015de4] dark:text-[#60A5FA]">Happy Beginning</span>
                  </h3>
                </header>

                <div className="h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent dark:via-blue-500/25" />

                {/* Beat 1: Age 19 Box + Narrative */}
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
                  <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border border-amber-200/75 bg-gradient-to-br from-[#FFF8EE] via-[#FEF3C7]/65 to-[#FFE5EC]/50 px-4 py-3.5 shadow-2xs dark:border-amber-500/20 dark:from-amber-950/40 dark:via-[#162040] dark:to-rose-950/30 lg:col-span-4 lg:h-full lg:flex-col lg:flex-nowrap lg:items-start lg:justify-center lg:p-6">
                    <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B45309] shadow-2xs dark:bg-white/10 dark:text-amber-300">
                      <Flame size={12} />
                      <span>Where It Started</span>
                    </div>
                    <div className="flex items-baseline gap-2 whitespace-nowrap lg:mt-2">
                      <span
                        className="text-4xl font-black leading-none tracking-tight text-[#1E100D] tabular-nums dark:text-white sm:text-5xl lg:text-6xl"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        19
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#604E4B] dark:text-slate-300 sm:text-xs">
                        Years Old
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-[15px] leading-[1.85] text-[#3E2F2C] dark:text-slate-200 sm:text-[16px] lg:col-span-8">
                    <p>
                      At just 19, Hari Haran dreamed of building something of his own through his love for food.
                    </p>
                    <p className="text-[#604E4B] dark:text-slate-300">
                      His first non-veg restaurant failed to make a profit, and more failures followed.
                      He had every reason to give up, but his dream meant too much to him.
                    </p>
                  </div>
                </div>

                {/* Turning Point Highlight (Unboxed Editorial Pivot) */}
                <div className="relative py-3 text-center sm:py-4">
                  <div className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-[#015de4]/30 to-transparent dark:via-blue-400/30" />
                  <p
                    className="mx-auto max-w-2xl text-[19px] font-bold leading-snug tracking-tight text-balance text-[#015de4] dark:text-[#60A5FA] sm:text-2xl lg:text-[1.65rem]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <span className="block">He changed the product, not the passion.</span>
                    <span className="mt-1 block text-[#1E100D] dark:text-white sm:mt-0.5">
                      He changed the plan, not the dream.
                    </span>
                  </p>
                  <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#015de4]/30 to-transparent dark:via-blue-400/30" />
                </div>

                {/* Beat 2: Age 23 Box + Mother & Son Co-Founders */}
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8">
                  <div className="order-last space-y-3 text-[15px] leading-[1.85] text-[#3E2F2C] dark:text-slate-200 sm:text-[16px] lg:order-first lg:col-span-8">
                    <p>
                      At age 23, With the love and support of his mother and co-founder, Ambika, he dared to start again.
                    </p>
                    <p className="font-medium text-[#1E100D] dark:text-white">
                      Together, they built Happy Beginning in Mogappair East, Chennai.
                    </p>
                  </div>

                  <div className="order-first relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border border-rose-200/75 bg-gradient-to-br from-[#FFE5EC]/70 via-[#FFFDF9] to-[#DCEBFF]/70 px-4 py-3.5 shadow-2xs dark:border-rose-400/20 dark:from-rose-950/35 dark:via-[#162040] dark:to-blue-950/45 lg:order-last lg:col-span-4 lg:h-full lg:flex-col lg:flex-nowrap lg:items-start lg:justify-center lg:p-6">
                    <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#E11D48] shadow-2xs dark:bg-white/10 dark:text-rose-300">
                      <Heart size={12} className="fill-current" />
                      <span>A Fresh Start</span>
                    </div>
                    <div className="flex items-baseline gap-2 whitespace-nowrap lg:mt-2">
                      <span
                        className="text-4xl font-black leading-none tracking-tight text-[#015de4] tabular-nums dark:text-blue-400 sm:text-5xl lg:text-6xl"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        23
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#604E4B] dark:text-slate-300 sm:text-xs">
                        Years Old
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent dark:via-blue-500/25" />

                {/* Beat 3: Three Mission Statements (Open Canvas Columns, No Inner Boxes) */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
                  <div className="flex items-start gap-3.5 md:flex-col md:gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706] dark:bg-amber-500/15 dark:text-amber-300">
                      <Sparkles size={16} />
                    </div>
                    <p className="text-[14.5px] leading-[1.8] text-[#3E2F2C] dark:text-slate-200">
                      Every dessert we serve is a reminder of the struggles we refused to give in to.
                    </p>
                  </div>

                  <div className="flex items-start gap-3.5 md:flex-col md:gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFE5EC] text-[#FF4D6D] dark:bg-rose-500/15 dark:text-rose-300">
                      <Heart size={16} />
                    </div>
                    <p className="text-[14.5px] leading-[1.8] text-[#3E2F2C] dark:text-slate-200">
                      Every customer who smiles makes us grateful that we never gave up.
                    </p>
                  </div>

                  <div className="flex items-start gap-3.5 md:flex-col md:gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EBF3FF] text-[#015de4] dark:bg-blue-500/15 dark:text-blue-300">
                      <Smile size={16} />
                    </div>
                    <p className="text-[14.5px] leading-[1.8] text-[#3E2F2C] dark:text-slate-200">
                      Our journey didn&apos;t begin with happiness, but we chose to create happiness for others.
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent dark:via-blue-500/25" />

                {/* Beat 4: Reminder Callout + Pull-Quote + Brand Seal (Seamlessly on Unified Canvas) */}
                <div className="mx-auto max-w-2xl space-y-8 text-center">
                  <p className="border-l-2 border-[#015de4]/50 pl-4 text-left text-[15px] leading-[1.85] text-[#3E2F2C] dark:border-blue-400/50 dark:text-slate-200 sm:border-l-0 sm:pl-0 sm:text-center sm:text-[16px]">
                    Happy Beginning is more than our story.<br className="hidden sm:block" /> It&apos;s a reminder to everyone who has ever failed, struggled or lost hope.&nbsp;
                    <br className="hidden sm:block" />
                    <span className="font-semibold text-[#1E100D] dark:text-white">
                      Your first failure doesn&apos;t have to be your final chapter. No matter how bitter life has been, you can always create a sweeter tomorrow.
                    </span>
                  </p>

                  {/* Defining Quote */}
                  <div className="relative pt-1">
                    <blockquote
                      className="-mt-4 text-xl font-bold leading-snug text-balance text-[#1E100D] dark:text-white sm:text-2xl lg:text-[1.7rem]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      We didn&apos;t have a happy beginning, so we created one.
                    </blockquote>
                  </div>

                  {/* Brand Logo & Tagline Sign-Off */}
                  <footer className="flex flex-col items-center justify-center gap-2 text-center">
                    <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-5 rounded-3xl border border-white/20 bg-white/12 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-md dark:bg-white/8 sm:flex-nowrap sm:gap-7 sm:p-6">
                      <img
                        src="/assets/logo_footer.svg"
                        alt="Happy Beginning Logo"
                        className="h-24 w-24 shrink-0 rounded-full object-contain drop-shadow sm:h-32 sm:w-32"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/logo_footer.png'
                        }}
                      />
                      <div className="flex flex-col items-center justify-center text-center sm:items-start sm:pr-3 sm:text-left">
                        <img
                          src="/assets/logo/brand_name.svg"
                          alt="Happy Beginning"
                          className="h-12 w-auto object-contain drop-shadow sm:h-18"
                        />
                        <span className="mt-1.5 block text-xs font-semibold tracking-wider text-[#015de4] uppercase dark:text-blue-300 sm:text-lg sm:whitespace-nowrap">
                          {SHOP_INFO.tagline}
                        </span>
                      </div>
                    </div>
                  </footer>
                </div>
              </div>
            </article>
          </motion.div>
        </div>

        {/* Brand values: exact wording from About.md */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="mb-6 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#015de4] dark:text-blue-300 sm:text-xs">What We Stand For</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="group rounded-2xl border border-blue-100/80 bg-white/75 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:border-white/10 dark:bg-neutral-900/70 sm:p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#015de4] dark:bg-blue-500/15 dark:text-blue-300"><Heart size={20} /></div>
              <h4 className="font-serif text-xl font-bold text-[#241915] dark:text-white">Made with Care.</h4>
              <p className="mt-2 text-sm leading-6 text-[#78655D] dark:text-neutral-400">Every bowl layered with love and precision.</p>
            </div>
            <div className="group rounded-2xl border border-blue-100/80 bg-white/75 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:border-white/10 dark:bg-neutral-900/70 sm:p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"><ShieldCheck size={20} /></div>
              <h4 className="font-serif text-xl font-bold text-[#241915] dark:text-white">Hygiene First.</h4>
              <p className="mt-2 text-sm leading-6 text-[#78655D] dark:text-neutral-400">Quality ingredients, care and attention to hygiene.</p>
            </div>
            <div className="group rounded-2xl border border-blue-100/80 bg-white/75 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 dark:border-white/10 dark:bg-neutral-900/70 sm:p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300"><Sparkles size={20} /></div>
              <h4 className="font-serif text-xl font-bold text-[#241915] dark:text-white">Real Affordability.</h4>
              <p className="mt-2 text-sm leading-6 text-[#78655D] dark:text-neutral-400">Premium-quality desserts, starting from ₹49.</p>
            </div>
          </div>
        </motion.div>

        {/* Keep the original four animated business metrics unchanged */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 rounded-3xl border border-white/80 bg-white/80 p-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-neutral-900/80 sm:p-8 lg:p-12"
        >
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 text-center sm:gap-8 lg:grid-cols-4">
            <div className="flex min-h-[105px] min-w-0 flex-col items-center justify-center border-b border-r border-blue-200/50 p-2 dark:border-neutral-800 lg:border-b-0">
              <div className="flex h-12 w-full items-center justify-center"><div className="flex min-w-[7ch] justify-center whitespace-nowrap tabular-nums"><AnimatedCounter target={30} suffix="+" /></div></div>
              <div className="mt-2 flex min-h-[2.5em] w-full items-center justify-center text-xs font-semibold leading-tight text-[#604E4B] dark:text-slate-400 sm:text-sm">Handcrafted Sweet Creations</div>
            </div>
            <div className="flex min-h-[105px] min-w-0 flex-col items-center justify-center border-b border-blue-200/50 p-2 dark:border-neutral-800 sm:border-r lg:border-b-0">
              <div className="flex h-12 w-full items-center justify-center"><div className="flex min-w-[7ch] justify-center whitespace-nowrap tabular-nums"><AnimatedCounter target={500} suffix=" ml" /></div></div>
              <div className="mt-2 flex min-h-[2.5em] w-full items-center justify-center text-xs font-semibold leading-tight text-[#604E4B] dark:text-slate-400 sm:text-sm">Generous Layered Bowl Portion</div>
            </div>
            <div className="flex min-h-[105px] min-w-0 flex-col items-center justify-center border-r border-blue-200/50 p-2 dark:border-neutral-800">
              <div className="flex h-12 w-full items-center justify-center"><div className="flex min-w-[7ch] justify-center whitespace-nowrap tabular-nums"><AnimatedCounter target={100} suffix="%" /></div></div>
              <div className="mt-2 flex min-h-[2.5em] w-full items-center justify-center text-xs font-semibold leading-tight text-[#604E4B] dark:text-slate-400 sm:text-sm">Fresh Daily Preparation</div>
            </div>
            <div className="flex min-h-[105px] min-w-0 flex-col items-center justify-center p-2">
              <div className="flex h-12 w-full items-center justify-center"><div className="flex min-w-[7ch] justify-center whitespace-nowrap tabular-nums"><AnimatedCounter target={10000} suffix="+" /></div></div>
              <div className="mt-2 flex min-h-[2.5em] w-full items-center justify-center text-xs font-semibold leading-tight text-[#604E4B] dark:text-slate-400 sm:text-sm">Smiles &amp; Sweet Beginnings</div>
            </div>
          </div>
        </motion.div>

        {/* Closing block: exact copy and requested actions from About.md */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl bg-[#0756C9] px-6 py-9 text-center shadow-xl shadow-blue-900/15 sm:px-10 sm:py-12"
        >
          <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -right-12 h-64 w-64 rounded-full bg-[#FFD76A]/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="mx-auto max-w-xl text-sm leading-7 text-blue-50/90 sm:text-base">
              If you are starting something, keep going. If something did not work, keep your path and change the product.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-blue-50/90 sm:text-base">
              That is what Hari did. Come and taste where it led.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/menu" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0756C9] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-blue-50">
                View Our Menu <ArrowUpRight size={16} />
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=Happy+Beginning+Mogappair+East+Chennai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20">
                Visit Us in Mogappair East <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
