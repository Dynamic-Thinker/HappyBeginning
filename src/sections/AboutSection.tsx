import { useEffect, useState, useRef } from 'react'
import { useInView, motion } from 'framer-motion'
import { Sparkles, Heart, ShieldCheck, Smile, Award } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'
import { Skeleton } from '../components/Skeleton'

function AnimatedCounter({ target, suffix = '', duration = 1800 }: { target: number; suffix?: string; duration?: number }) {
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
      const current = Math.floor(startValue + (target - startValue) * easedProgress)
      setCount(current)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    animationFrameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrameId)
  }, [isInView, target, duration])

  return (
    <div
      ref={ref}
      className="text-3xl sm:text-4xl font-extrabold text-[#015de4] dark:text-[#3b82f6] tabular-nums inline-block leading-none"
      style={{ fontFamily: 'var(--font-heading)', fontVariantNumeric: 'tabular-nums' }}
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  )
}

export default function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasPlayedRef = useRef(false);
  const playPendingRef = useRef(false);
  const inViewRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showEndFrame, setShowEndFrame] = useState(false);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (hasPlayedRef.current || playPendingRef.current || !inViewRef.current || !video) return;

    // Request playback as soon as the video enters view. Do not wait for
    // canplaythrough: browsers may delay or never dispatch that event.
    playPendingRef.current = true;
    let playPromise: Promise<void> | undefined;

    try {
      playPromise = video.play();
    } catch {
      playPendingRef.current = false;
      return;
    }

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          playPendingRef.current = false;
          hasPlayedRef.current = true;
          if (timerRef.current) clearTimeout(timerRef.current);
          setShowEndFrame(false);
        })
        .catch(() => {
          playPendingRef.current = false;
          // Autoplay may be rejected by iOS Low Power Mode or browser policy.
          // Persistent gesture listeners below allow another attempt.
        });
    } else {
      playPendingRef.current = false;
    }
  };

  const handleVideoReady = () => {
    attemptPlay();
  };

  const handleVideoPlaying = () => {
    playPendingRef.current = false;
    hasPlayedRef.current = true;
    if (timerRef.current) clearTimeout(timerRef.current);
    setShowEndFrame(false);
  };

  const handleViewportEnter = () => {
    inViewRef.current = true;
    if (hasPlayedRef.current) return;

    // Show the ending frame as a temporary visual fallback if playback
    // has not started; it does not stop the video from loading or retrying.
    if (!timerRef.current) {
      timerRef.current = setTimeout(() => {
        if (!hasPlayedRef.current) setShowEndFrame(true);
      }, 3000);
    }

    attemptPlay();
  };

  // Keep retrying after genuine user gestures if autoplay was initially denied.
  useEffect(() => {
    const handleUserInteraction = () => {
      if (!hasPlayedRef.current && inViewRef.current) attemptPlay();
    };

    window.addEventListener("touchstart", handleUserInteraction, { passive: true });
    window.addEventListener("click", handleUserInteraction);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("click", handleUserInteraction);
    };
  }, []);


  return (
    <section id="about" className="py-6 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="min-h-[68dvh] sm:min-h-[70dvh] flex flex-col text-center max-w-3xl mx-auto px-2 sm:px-4 pt-0 sm:pt-2 pb-15 sm:pb-10">
          <div className="inline-flex items-center justify-center self-center mx-auto gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-3">
            <Sparkles size={13} className="text-[#F59E0B]" />
            <span>Started at 19. Never gave up.</span>
          </div>
          <h2
            className="text-2xl sm:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight scale-116 sm:scale-100 leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            The Mother and Son Behind Happy Beginning
          </h2>
          <br className="hidden sm:block" />
          <p className="mt-6 sm:mt-3 text-sm sm:text-base text-[#3E2F2C] dark:text-slate-300 font-light">
            Happy Beginning is a Chennai dessert brand founded by <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Hari Haran</span> and his mother, <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Ambika</span>.<br />Hari entered the food industry at 19.<br className="block sm:hidden" />His first venture, a non-veg restaurant, did not make a profit. He did not leave food. He changed what he made, and he kept going.<br className="block sm:hidden" />Today, he and his mother run <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Happy Beginning</span> in Mogappair East, Chennai.
          </p>
          <div className="w-screen relative left-1/2 -translate-x-1/2 mt-auto pt-8 sm:pt-12 overflow-hidden leading-none pointer-events-none select-none">
            <img
              src="/assets/hb/wave-divider.svg"
              alt=""
              className="w-full h-16 sm:h-32 object-cover opacity-85 block"
            />
          </div>
        </div>

        {/* 2-Column Story Grid: Desktop Video Left (5 cols) & Narrative Right (7 cols); Mobile Video Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          
          {/* Left Column: Founders Meeting Video (5 Cols Desktop, 1st in DOM on Mobile) */}
          <div className="lg:col-span-5 w-full">
            <div className="lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex justify-center"
              >
                <div className="w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/90 dark:border-white/10 bg-neutral-950/20 backdrop-blur-sm relative group">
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
                    className='w-full h-full object-cover rounded-3xl select-none pointer-events-none transition-opacity duration-300 opacity-100'
                  >
                    <source src="/assets/about/founders_meeting.mp4" type="video/mp4" />
                  </motion.video>

                  {/* Fallback Ending Frame Overlay */}
                  <img
                    src="/assets/about/ending_frame.webp"
                    alt="Hari Haran and Ambika, founders of Happy Beginning"
                    className={`absolute inset-0 w-full h-full object-cover rounded-3xl select-none pointer-events-none transition-opacity duration-500 ${
                      showEndFrame ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Subtle Ambient Video Overlay Ring */}
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20 pointer-events-none" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Narrative Division with Frosted Glass Effect (7 Cols Desktop, Overlapping Bottom 20% on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 mt-0 relative z-10"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/80 dark:border-white/10 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-2xl shadow-2xl p-5 sm:p-7 lg:p-8 space-y-6 sm:space-y-7">

              {/* Decorative background */}
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-blue-100/50 dark:bg-blue-500/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-amber-100/40 dark:bg-amber-500/5 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">

                {/* HEADER */}
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase text-blue-700 dark:text-blue-400">
                      The Story Behind Happy Beginning
                    </span>
                  </div>

                  <h2 className="font-serif text-[25px] sm:text-3xl lg:text-[34px] leading-[1.2] font-bold text-neutral-900 dark:text-white">
                    Every beginning has a story.
                    <span className="block text-[#015DE4]">
                      Ours began at 19.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                    At 19, Hari Haran stepped into the food industry.
                    It was the path he chose, and he has never left it.
                  </p>
                </div>

                {/* JOURNEY TIMELINE */}
                <div className="space-y-5">

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center text-xs font-bold text-[#015DE4]">
                        01
                      </div>
                      <div className="w-px flex-1 min-h-10 bg-gradient-to-b from-blue-200 to-transparent dark:from-blue-500/40" />
                    </div>

                    <div className="pb-2 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#015DE4]">
                        The First Step
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                        The first restaurant didn't make a profit.
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                        His first venture was a non-veg restaurant. It did not make a profit, and failures followed. For many people, that is where the story ends. For Hari, it was where he learned what to do differently.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center text-xs font-bold text-[#015DE4]">
                        02
                      </div>
                      <div className="w-px flex-1 min-h-10 bg-gradient-to-b from-blue-200 to-transparent dark:from-blue-500/40" />
                    </div>

                    <div className="pb-2 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#015DE4]">
                        The Turning Point
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                        The road stayed the same. The product changed.
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                        Hari never changed his path. He stayed in food. The only thing he changed was the product. Each setback taught him something, and he used it to try again.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center text-xs font-bold text-[#015DE4]">
                        03
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#015DE4]">
                        A New Beginning
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white">
                        A mother and son, one kitchen.
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                        Hari did not do it alone. His mother, Ambika, is his co-founder. Together, a mother and a son built Happy Beginning in Mogappair East, one dessert at a time.
                      </p>
                    </div>
                  </div>

                </div>

                {/* FOUNDER HIGHLIGHT */}
                <div className="relative overflow-hidden rounded-2xl border border-blue-100 dark:border-blue-400/20 bg-gradient-to-br from-blue-50 via-white to-amber-50 dark:from-blue-950/40 dark:via-neutral-900 dark:to-neutral-800 p-4 sm:p-5">

                  <div className="absolute -right-5 -top-7 text-7xl font-serif text-blue-200/40 dark:text-blue-400/10 select-none">
                    “
                  </div>

                  <div className="relative space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-white dark:bg-neutral-800 shadow-sm flex items-center justify-center text-sm">
                        ♥
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-blue-700 dark:text-blue-400">
                        Built Together
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                      More than a business. A family beginning.
                    </h3>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                      Every Happy Beginning starts with one more try
                      If you are starting something, or starting again, this story is for you. Keep your path. Change what is not working. Never give up. And when you are ready for something sweet, we are in Mogappair East.
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      <span className="h-px w-7 bg-blue-300 dark:bg-blue-500/50" />
                      <span className="text-[11px] italic font-medium text-neutral-500 dark:text-neutral-400">
                        Happy Beginning
                      </span>
                    </div>
                  </div>
                </div>

                {/* WHAT WE BELIEVE */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                      What we believe.
                    </h3>
                    <span className="text-[9px] font-bold tracking-widest uppercase text-neutral-400">
                      Our Promise
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">

                    <div className="group rounded-xl border border-neutral-100 dark:border-white/10 bg-white/70 dark:bg-neutral-800/60 p-3 hover:border-blue-200 dark:hover:border-blue-400/30 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/15 flex items-center justify-center mb-2">
                        <span className="text-blue-600 text-base">✦</span>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white mb-1">
                        Premium for Everyone
                      </h4>
                      <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                        Premium-quality desserts should be affordable for everyone, from little ones to adults.
                      </p>
                    </div>

                    <div className="group rounded-xl border border-neutral-100 dark:border-white/10 bg-white/70 dark:bg-neutral-800/60 p-3 hover:border-blue-200 dark:hover:border-blue-400/30 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 flex items-center justify-center mb-2">
                        <span className="text-emerald-600 text-base">♡</span>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white mb-1">
                        Quality & Care
                      </h4>
                      <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                        Quality ingredients, genuine care and attention to hygiene.
                      </p>
                    </div>

                    <div className="group rounded-xl border border-neutral-100 dark:border-white/10 bg-white/70 dark:bg-neutral-800/60 p-3 hover:border-blue-200 dark:hover:border-blue-400/30 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-500/15 flex items-center justify-center mb-2">
                        <span className="text-amber-600 text-base">☼</span>
                      </div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white mb-1">
                        Balanced Goodness
                      </h4>
                      <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                        The right balance of quality, taste, freshness and affordability.
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Animated Metrics Bar with Frosted Glass Styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 p-5 sm:p-8 lg:p-12 shadow-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-3 sm:gap-8 text-center">

            {/* STAT 1 */}
            <div className="p-2 min-w-0 min-h-[105px] flex flex-col items-center justify-center border-r border-b border-blue-200/50 dark:border-neutral-800 lg:border-b-0">
              <div className="w-full h-12 flex items-center justify-center">
                <div className="min-w-[7ch] flex justify-center whitespace-nowrap tabular-nums">
                  <AnimatedCounter target={30} suffix="+" />
                </div>
              </div>
              <div className="w-full min-h-[2.5em] flex items-center justify-center text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2 leading-tight">
                Handcrafted Sweet Creations
              </div>
            </div>

            {/* STAT 2 */}
            <div className="p-2 min-w-0 min-h-[105px] flex flex-col items-center justify-center border-b border-blue-200/50 dark:border-neutral-800 lg:border-b-0 lg:border-r">
              <div className="w-full h-12 flex items-center justify-center">
                <div className="min-w-[7ch] flex justify-center whitespace-nowrap tabular-nums">
                  <AnimatedCounter target={500} suffix=" ml" />
                </div>
              </div>
              <div className="w-full min-h-[2.5em] flex items-center justify-center text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2 leading-tight">
                Generous Layered Bowl Portion
              </div>
            </div>

            {/* STAT 3 */}
            <div className="p-2 min-w-0 min-h-[105px] flex flex-col items-center justify-center border-r border-blue-200/50 dark:border-neutral-800 lg:border-r">
              <div className="w-full h-12 flex items-center justify-center">
                <div className="min-w-[7ch] flex justify-center whitespace-nowrap tabular-nums">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
              </div>
              <div className="w-full min-h-[2.5em] flex items-center justify-center text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2 leading-tight">
                Fresh Daily Preparation
              </div>
            </div>

            {/* STAT 4 */}
            <div className="p-2 min-w-0 min-h-[105px] flex flex-col items-center justify-center">
              <div className="w-full h-12 flex items-center justify-center">
                <div className="min-w-[7ch] flex justify-center whitespace-nowrap tabular-nums">
                  <AnimatedCounter target={10000} suffix="+" />
                </div>
              </div>
              <div className="w-full min-h-[2.5em] flex items-center justify-center text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2 leading-tight">
                Smiles &amp; Sweet Beginnings
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}
