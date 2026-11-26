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

export default function AboutSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    // Ensure video plays once on mount and freezes on the final frame
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay may be restricted if unmuted, but video is muted
      })
    }
  }, [])

  return (
    <section id="about" className={`${hideHeader ? 'py-4 sm:py-6' : 'py-20'} relative scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Optional Header (Hidden on dedicated About page to avoid double headings) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-3">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>Our Heritage</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              The Story Behind Happy Beginning
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3E2F2C] dark:text-slate-300 font-light">
              Founded by Ambika and Hari Haran with a heartfelt mission for Chennai dessert lovers.
            </p>
          </div>
        )}

        {/* 2-Column Story Grid: Desktop Video Left (5 cols) & Narrative Right (7 cols); Mobile Video Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          
          {/* Left Column: Founders Meeting Video (5 Cols Desktop, 1st in DOM on Mobile) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 w-full flex justify-center sticky top-24"
          >
            <div className="w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/90 dark:border-white/10 bg-neutral-950/20 backdrop-blur-sm relative group">
              {!isVideoLoaded && (
                <Skeleton className="absolute inset-0 w-full h-full rounded-3xl z-10" />
              )}
              <video
                ref={videoRef}
                src="/assets/about/founders_meeting.mp4"
                autoPlay
                muted
                playsInline
                controls={false}
                onLoadedData={() => setIsVideoLoaded(true)}
                onEnded={(e) => {
                  e.currentTarget.pause()
                }}
                className={`w-full h-full object-cover rounded-3xl select-none pointer-events-none transition-opacity duration-300 ${
                  isVideoLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
              
              {/* Subtle Ambient Video Overlay Ring */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20 pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Narrative Division with Frosted Glass Effect (7 Cols Desktop, Overlapping Bottom 20% on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 -mt-16 sm:-mt-0 relative z-10"
          >
            <div className="bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-white/80 dark:border-white/10 p-6 sm:p-10 lg:p-12 rounded-3xl shadow-2xl space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/80 dark:bg-blue-950/80 border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold text-[#015de4] dark:text-[#3b82f6]">
                <Award size={13} className="text-[#015de4] dark:text-[#3b82f6]" />
                <span>Our Humble Beginnings</span>
              </div>

              <h3
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E100D] dark:text-white leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                A Chennai Dessert Brand Born in{' '}
                <span className="text-[#015de4] dark:text-[#3b82f6]">Mogappair East</span>
              </h3>

              <div className="space-y-4 text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed text-base sm:text-lg">
                <p className="font-normal text-lg sm:text-xl text-[#1E100D] dark:text-white">
                  Happy Beginning is a Chennai dessert brand founded by{' '}
                  <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Ambika</span> and{' '}
                  <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Hari Haran</span>.
                </p>

                <p>
                  We started with a simple vision: to make premium-quality desserts genuinely affordable for everyone, from little ones to adults. We believe everyone deserves desserts made with quality ingredients, care, and attention to hygiene.
                </p>

                <p>
                  Our aim is the right balance of quality, taste, freshness, and affordability, without compromising on our standards. Every dessert is prepared with love and dedication, so every bite brings a little happiness.
                </p>

                {/* Tagline Callout */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50/80 to-amber-50/60 dark:from-blue-950/50 dark:to-neutral-900/60 border border-blue-200/50 dark:border-blue-900/30">
                  <p className="font-medium text-[#1E100D] dark:text-white italic text-base sm:text-lg">
                    Our shop is in Mogappair East, and our tagline says it best:{' '}
                    <span className="text-[#015de4] dark:text-[#3b82f6] not-italic font-bold block sm:inline mt-1 sm:mt-0">
                      “{SHOP_INFO.tagline}”
                    </span>
                  </p>
                </div>
              </div>

              {/* Core Values 3-Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
                <div className="p-4 rounded-2xl bg-white/70 dark:bg-neutral-800/60 border border-blue-100/70 dark:border-neutral-700/60 shadow-xs hover:border-blue-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] flex items-center justify-center mb-2.5">
                    <Heart size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-[#1E100D] dark:text-white mb-1">Made With Care</h4>
                  <p className="text-xs text-[#604E4B] dark:text-slate-400 leading-snug">Every bowl layered with love and precision.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/70 dark:bg-neutral-800/60 border border-blue-100/70 dark:border-neutral-700/60 shadow-xs hover:border-blue-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2.5">
                    <ShieldCheck size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-[#1E100D] dark:text-white mb-1">Strict Hygiene</h4>
                  <p className="text-xs text-[#604E4B] dark:text-slate-400 leading-snug">Top-grade ingredients in clean kitchen environments.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/70 dark:bg-neutral-800/60 border border-blue-100/70 dark:border-neutral-700/60 shadow-xs hover:border-blue-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2.5">
                    <Smile size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-[#1E100D] dark:text-white mb-1">Real Affordability</h4>
                  <p className="text-xs text-[#604E4B] dark:text-slate-400 leading-snug">Gourmet dessert experience starting from ₹49.</p>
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
          className="rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 p-8 sm:p-12 shadow-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-blue-200/50 dark:divide-neutral-800">
            <div className="p-2">
              <AnimatedCounter target={30} suffix="+" />
              <div className="text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2">
                Handcrafted Sweet Creations
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={500} suffix=" ml" />
              <div className="text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2">
                Generous Layered Bowl Portion
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={100} suffix="%" />
              <div className="text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2">
                Fresh Daily Preparation
              </div>
            </div>

            <div className="p-2">
              <AnimatedCounter target={10000} suffix="+" />
              <div className="text-xs sm:text-sm font-semibold text-[#604E4B] dark:text-slate-400 mt-2">
                Smiles &amp; Sweet Beginnings
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
