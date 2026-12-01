import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'
import { Heart, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react'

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


        {/* Video remains in its original left column; story is on the right */}
        <div className="mb-14 grid grid-cols-1 items-stretch gap-8 lg:mb-16 lg:grid-cols-12 lg:gap-12">
          <div className="w-full lg:col-span-5">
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 lg:col-span-7"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-neutral-900/90 sm:p-7 lg:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-100/50 blur-3xl dark:bg-blue-500/10" />
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-amber-100/40 blur-3xl dark:bg-amber-500/5" />

              <div className="relative space-y-8 sm:space-y-9">
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#015de4] dark:text-blue-400 sm:text-xs">
                    Our Founder: Hari Haran
                  </p>
                  <p className="text-sm leading-7 text-[#3E2F2C] dark:text-neutral-300 sm:text-[15px] sm:leading-8">
                    At 19, Hari Haran walked into the food industry. His first restaurant, a non-veg restaurant, made no profit. Failure followed failure. He never changed his path. He only changed the product. And with his mother, Ambika, beside him, he chose to begin again. That choice became Happy Beginning.
                  </p>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent dark:via-blue-500/30" />

                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#015de4] dark:text-blue-400 sm:text-xs">
                      The Story Behind Happy Beginning
                    </p>
                    <h3 className="font-serif text-2xl font-bold leading-tight text-[#1E100D] dark:text-white sm:text-3xl">
                      The Story Behind Happy Beginning
                    </h3>
                  </div>

                  <div className="space-y-5 text-[13px] leading-7 text-[#5E4B45] dark:text-neutral-300 sm:text-[15px] sm:leading-8">
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-[#211714] dark:text-white">He was 19.</h4>
                      <p>Most people his age were still figuring out what to do. Hari Haran had already decided. Food. Not a phase, but a path.</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-[#211714] dark:text-white">The restaurant did not make a profit.</h4>
                      <p>His first venture was a non-veg restaurant. The doors opened and the effort went in. The profit never came.</p>
                      <p>Then came more failures.</p>
                      <p>A lot of people would have walked away. Hari did not.</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-[#211714] dark:text-white">Same path. New product.</h4>
                      <p>This is what makes his story different. Hari never left food, and he never went looking for an easier road. He decided the path was right and only the product had to change.</p>
                      <p>So he changed the product. Not the path. Not the dream.</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-[#211714] dark:text-white">A mother. A son. One mission.</h4>
                      <p>Beside him is Ambika, his mother and co-founder. A mother and a son, building one dessert brand together in Mogappair East, Chennai.</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-[#211714] dark:text-white">Happy Beginning</h4>
                      <p>For us, the name is a reminder. A failed start is not the end of the story. It can be the first page.</p>
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-amber-50 p-5 dark:border-blue-400/20 dark:from-blue-950/40 dark:via-neutral-900 dark:to-neutral-800 sm:p-7">
                  <div className="pointer-events-none absolute -right-3 -top-8 select-none font-serif text-8xl leading-none text-blue-200/50 dark:text-blue-400/10">“</div>
                  <p className="relative mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#015de4] dark:text-blue-400">A thought that defines our beginning</p>
                  <blockquote className="relative font-serif text-2xl font-bold leading-snug text-[#211714] dark:text-white sm:text-3xl">
                    We never changed the path. Only the product.
                  </blockquote>
                </div>
              </div>
            </div>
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
