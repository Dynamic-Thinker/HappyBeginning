import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag, MapPin, HelpCircle, Car, Wifi, Star, ExternalLink } from 'lucide-react'
import HeroHomeSection from '../components/home/HeroHomeSection'
import BestsellerRevolvingSlide1 from '../components/home/BestsellerRevolvingSlide1'
import BrandStorySlide2 from '../components/home/BrandStorySlide2'
import RotatingStandSlide3 from '../components/home/RotatingStandSlide3'
import { Decoration } from '../components/DecorativeElements'
import { SHOP_INFO } from '../data/happyBeginningData'
import { googleReviews } from '../data/googleReviews'

const WHY_CHOOSE_US = [
  {
    num: 1,
    title: 'Playful Flavours',
    description: 'Playful flavour combinations and attractive takeaway presentation that looks as good as it tastes.',
    bg: 'bg-blue-50 dark:bg-blue-950',
    color: 'text-[#015de4]',
  },
  {
    num: 2,
    title: 'Real Affordability',
    description: 'Affordable desserts for students, families, and office groups, with stick waffles from ₹49 and bowl cakes from ₹120.',
    bg: 'bg-pink-50 dark:bg-pink-950',
    color: 'text-[#FF4D6D]',
  },
  {
    num: 3,
    title: 'Daily Freshness & Hygiene',
    description: 'Freshly made desserts prepared in small batches with quality ingredients and strict hygiene standards.',
    bg: 'bg-amber-50 dark:bg-amber-950',
    color: 'text-[#F59E0B]',
  },
  {
    num: 4,
    title: 'Parcel-Safe Chocolate',
    description: 'A takeaway tip: ask for Parcel-Safe Chocolate when you take desserts away for the best taste on the go.',
    bg: 'bg-blue-50 dark:bg-blue-950',
    color: 'text-[#015de4]',
  },
]


// Official four-colour Google brand mark, matching GoogleReviewsSection.
function GoogleBrandIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
    </svg>
  )
}

export default function HomePage() {
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 640 : false))

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.title = 'Happy Beginning | Bowl Cakes & Waffles in Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Layered bowl cakes, loaded waffles, brownie cups and laban desserts in Mogappair East, Chennai. Open 2 PM to 11 PM. Take away or order online.'
      )
    }
  }, [])

  return (
    <div className="relative w-full min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      
      {/* 1. Hero Section with Ambient Left Video (Desktop) & Transparent High-Vis Background Video (Mobile) */}
      <HeroHomeSection />

      {/* Decorative Wave Divider Transition (from AGENT-INSTRUCTIONS.md) */}
      <div className="w-full overflow-hidden leading-none -mt-1 pointer-events-none select-none">
        <img
          src="/assets/hb/wave-divider.svg"
          alt=""
          className="w-full h-8 sm:h-14 object-cover opacity-85"
        />
      </div>

      {/* 2. 3D Revolving Bestseller Showcase Section (Interactive Orbit Carousel) */}
      <BestsellerRevolvingSlide1 />

      {/* 3. Founder Story Showcase Section */}
      <BrandStorySlide2 />

      {/* 4. 3D Rotating Eyewear Stand Categories Section */}
      <RotatingStandSlide3 />

      {/* 5. Why People Choose Us (Frosted Glass Cards + Warm Palette Accents) */}
      <section id="why-choose-us" className="py-24 relative bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0c1630] border-t border-blue-100/60 dark:border-neutral-800 overflow-hidden hb-decor-stage">
        {/* Desktop Left Decorative Accents */}
        <div className="hidden lg:block absolute left-4 xl:left-10 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="blob-powder-blue" className="w-32 h-32 opacity-35" />
          <Decoration name="doodle-sprinkles" className="w-12 h-12 -mt-6 ml-6 opacity-45" />
        </div>

        {/* Desktop Right Decorative Accents */}
        <div className="hidden lg:block absolute right-4 xl:right-10 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="doodle-sparkle" className="w-8 h-8 mb-2 mr-6 opacity-60" />
          <Decoration name="cupcake-line-art" className="w-24 h-24 opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>Quality &amp; Care</span>
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black text-[#1E100D] dark:text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Why People Choose Us
            </h2>
            <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light">
              Crafted fresh daily with genuine ingredients and authentic Belgian chocolate
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, index) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: isMobile ? index * 0.12 : 0,
                }}
                className="p-6 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-white dark:border-neutral-800 shadow-md space-y-3"
              >
                <div className={`w-10 h-10 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center font-bold`}>
                  {item.num}
                </div>
                <h3 className="font-bold text-base text-[#1E100D] dark:text-white">{item.title}</h3>
                <p className="text-xs text-[#4A3E3D] dark:text-slate-300 leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <span className="block h-3 sm:h-12" aria-hidden="true" />

          {/* Customer reviews — aligned to the approved asymmetric reference layout */}
          <div className="mt-8 sm:mt-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 sm:mb-7 flex flex-col items-center text-center"
            >
              <h2
                className="text-3xl sm:text-4xl font-black text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                What Our Customers Say
              </h2>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-[#39251F] dark:text-slate-300">
                Real words from our dessert lovers.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-4 lg:gap-5">
              {/* Dreamart — full-width featured review.
                  Desktop: placed beneath the two compact reviews.
                  Mobile: retains its original first position. */}
              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative order-2 md:col-span-2 flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#8BCBFF] bg-gradient-to-br from-white via-[#F8FBFF] to-[#EAF3FF] p-5 sm:p-6 lg:p-7 shadow-[0_12px_30px_rgba(1,93,228,0.12)] dark:border-blue-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/70"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-[#DDF3FF] shadow-[0_4px_12px_rgba(1,93,228,0.15)] dark:border-slate-700">
                    <img
                      src={googleReviews[0].avatarUrl}
                      alt={`${googleReviews[0].author}'s profile`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(event) => {
                        const image = event.currentTarget
                        if (googleReviews[0].originalAvatarUrl && image.src !== googleReviews[0].originalAvatarUrl) {
                          image.src = googleReviews[0].originalAvatarUrl
                        } else {
                          image.style.visibility = 'hidden'
                        }
                      }}
                    />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-lg sm:text-xl font-extrabold leading-tight text-[#1E100D] dark:text-white">
                      {googleReviews[0].author}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-0.5" aria-label={`${googleReviews[0].rating} out of 5 stars`}>
                      {Array.from({ length: googleReviews[0].rating }).map((_, i) => (
                        <Star key={i} size={18} className="fill-[#F5B51B] text-[#F5B51B]" />
                      ))}
                    </div>
                  </div>
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-[#263247] shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    <GoogleBrandIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">Google Review</span>
                    <span className="sm:hidden">Google</span>
                  </span>
                </div>

                <div className="mt-4 flex min-w-0 gap-2">
                  <span className="shrink-0 select-none font-serif text-4xl font-bold leading-[0.75] text-[#78B9F5]">“</span>
                  <p className="min-w-0 whitespace-pre-line break-normal pt-1 text-sm sm:text-[15px] lg:text-base font-medium leading-[1.62] text-[#263747] dark:text-slate-100">
                    {googleReviews[0].text}
                  </p>
                </div>

                <a
                  href={googleReviews[0].googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 ml-9 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#015DE4] underline decoration-2 underline-offset-2 transition-colors hover:text-[#003FAD] dark:text-blue-300 dark:hover:text-blue-200"
                >
                  Read on Google <ExternalLink size={13} />
                </a>
              </motion.article>

              {/* Lung Gonmei and Jenchuimei Kamei — side by side above Dreamart on desktop.
                  On mobile this remains a vertical stack after Dreamart, as before. */}
              <div className="order-1 md:col-span-2 grid min-w-0 grid-cols-1 md:grid-cols-2 items-stretch gap-4 lg:gap-5">
                {[googleReviews[2], googleReviews[5]].map((review, index) => (
                  <motion.article
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[26px] border p-4 sm:p-5 lg:p-5 shadow-[0_9px_24px_rgba(84,51,33,0.07)] backdrop-blur-sm ${
                      index === 0
                        ? 'border-[#F5BBD3] bg-gradient-to-br from-white via-[#FFF9FC] to-[#FFF0F6] dark:border-pink-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-pink-950/30'
                        : 'border-[#F1D58F] bg-gradient-to-br from-white via-[#FFFCF4] to-[#FFF4D8] dark:border-amber-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className={`h-12 w-12 shrink-0 overflow-hidden rounded-full border-[3px] border-white shadow-sm dark:border-slate-700 ${
                        index === 0 ? 'bg-[#FCE3EF]' : 'bg-[#FFF0C9]'
                      }`}>
                        <img
                          src={review.avatarUrl}
                          alt={`${review.author}'s profile`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onError={(event) => {
                            const image = event.currentTarget
                            if (review.originalAvatarUrl && image.src !== review.originalAvatarUrl) {
                              image.src = review.originalAvatarUrl
                            } else {
                              image.style.visibility = 'hidden'
                            }
                          }}
                        />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-base sm:text-lg font-extrabold leading-tight text-[#1E100D] dark:text-white">
                          {review.author}
                        </h3>
                        <div className="mt-1 flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} size={18} className="fill-[#F5B51B] text-[#F5B51B]" />
                          ))}
                        </div>
                      </div>
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-[#263247] shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                        <GoogleBrandIcon className="h-4 w-4" />
                        <span className="hidden sm:inline">Google Review</span>
                        <span className="sm:hidden">Google</span>
                      </span>
                    </div>

                    <div className="mt-3 flex min-w-0 gap-2">
                      <span className={`shrink-0 select-none font-serif text-4xl font-bold leading-[0.75] ${
                        index === 0 ? 'text-[#F2A8C8]' : 'text-[#EFCF8C]'
                      }`}>“</span>
                      <p className="min-w-0 break-normal pt-0.5 text-sm sm:text-[15px] lg:text-base font-medium leading-[1.62] text-[#263747] dark:text-slate-100">
                        {review.text}
                      </p>
                    </div>

                    <a
                      href={review.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto pt-3 pb-1 ml-9 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#015DE4] underline decoration-2 underline-offset-2 transition-colors hover:text-[#003FAD] dark:text-blue-300 dark:hover:text-blue-200"
                    >
                      Read on Google <ExternalLink size={13} />
                    </a>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Find Us & Location Summary Banner (with Parking & Wi-Fi) */}
      <section id="location" className="py-20 relative bg-[#FFFDF9] dark:bg-[#070d1e] overflow-hidden hb-decor-stage">
        {/* Desktop Left Decorative Accents */}
        <div className="hidden lg:block absolute left-4 xl:left-12 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="blob-powder-blue" className="w-36 h-36 opacity-35" />
          <Decoration name="doodle-sparkle" className="w-8 h-8 -mt-10 ml-12 opacity-60" />
        </div>

        {/* Desktop Right Decorative Accents */}
        <div className="hidden lg:block absolute right-4 xl:right-12 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="doodle-heart-blue" className="w-10 h-10 mb-2 mr-8 opacity-60" />
          <Decoration name="castle-line-art" className="w-28 h-28 opacity-25" />
        </div>

        {/* Mobile floating doodle */}
        <div className="lg:hidden absolute top-4 right-4 pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.5, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <Decoration name="doodle-sparkle" className="w-7 h-7" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="p-8 sm:p-12 rounded-3xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border-2 border-white dark:border-neutral-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="space-y-3 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                Visit Us in Person
              </span>
              <h2 className="text-3xl font-black text-[#1E100D] dark:text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                Block 10, Pari Salai, Mogappair East
              </h2>
              <p className="text-sm text-[#4A3E3D] dark:text-slate-300 font-light max-w-xl">
                Near 7H bus depot, opposite A2B • Open 2:00 PM to 11:00 PM every day. Serving Mogappair, Nolambur, Padi, and Anna Nagar.
              </p>

              {/* Quick Amenity Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2 text-xs font-semibold text-[#1E100D] dark:text-slate-200">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-neutral-800 border border-blue-100 dark:border-neutral-700">
                  <Car size={13} className="text-[#015de4] dark:text-[#3b82f6]" /> Parking Spaces
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-neutral-800 border border-blue-100 dark:border-neutral-700">
                  <Wifi size={13} className="text-[#015de4] dark:text-[#3b82f6]" /> Free Wi-Fi
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/locations/mogappair-east/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 active:scale-95 transition-all"
              >
                <MapPin size={16} />
                <span>View Map &amp; Directions</span>
              </Link>
              <a
                href={`tel:${SHOP_INFO.phoneCall}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-neutral-800 text-[#1E100D] dark:text-white font-bold text-xs border border-slate-200 dark:border-neutral-700 shadow-sm active:scale-95 transition-all"
              >
                <span>Call Store ({SHOP_INFO.phonePrimary})</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. Quick FAQ Link Section */}
      <section id="faq" className="py-16 relative border-t border-slate-200/60 dark:border-neutral-800 bg-[#FFFDF9] dark:bg-[#070d1e] overflow-hidden hb-decor-stage">
        {/* Desktop Left Decorative Accent */}
        <div className="hidden lg:block absolute left-8 xl:left-20 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="chocolate-chunk" className="w-12 h-12 opacity-50 hb-product-float" />
          <Decoration name="doodle-sprinkles" className="w-14 h-14 mt-4 ml-2 opacity-40" />
        </div>

        {/* Desktop Right Decorative Accent */}
        <div className="hidden lg:block absolute right-8 xl:right-20 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="cupcake-line-art" className="w-20 h-20 opacity-35" />
          <Decoration name="doodle-heart-pink" className="w-8 h-8 mt-2 mr-4 opacity-50" />
        </div>

        {/* Mobile floating doodle */}
        <div className="lg:hidden absolute bottom-4 left-6 pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.45, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <Decoration name="doodle-heart-pink" className="w-6 h-6" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5"
        >
          <HelpCircle className="w-10 h-10 mx-auto text-[#015de4]" />
          <h2 className="text-3xl font-black text-[#1E100D] dark:text-white" style={{ fontFamily: 'var(--font-heading)' }}>
            Got Questions About Our Desserts?
          </h2>
          <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 font-light max-w-lg mx-auto">
            Read our direct answers on parking, eggless options, bowl cake sizing, Choco Laban ingredients, and takeaway packaging.
          </p>
          <div className="pt-2">
            <Link
              to="/faq/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] hover:bg-[#015de4] hover:text-white dark:hover:bg-[#015de4] text-xs font-bold transition-all shadow-sm"
            >
              <span>View Frequently Asked Questions</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 8. Order Online Redirection Portals (Placed at Very Bottom of Page) */}
      <section id="order-online-portals" className="py-20 relative bg-gradient-to-b from-[#EBF3FF] via-[#FFFDF9] to-[#FFFDF9] dark:from-[#091126] dark:via-[#070d1e] dark:to-[#070d1e] border-t border-blue-100/60 dark:border-neutral-800 overflow-hidden hb-decor-stage">
        {/* Desktop Left Decorative Accents */}
        <div className="hidden lg:block absolute left-6 xl:left-16 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="blob-buttercream" className="w-36 h-36 opacity-40" />
          <Decoration name="doodle-sparkle" className="w-9 h-9 -mt-8 ml-8 opacity-60" />
        </div>

        {/* Desktop Right Decorative Accents */}
        <div className="hidden lg:block absolute right-6 xl:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          <Decoration name="blob-pink" className="w-36 h-36 opacity-35" />
          <Decoration name="chocolate-chunk" className="w-11 h-11 -mt-10 mr-10 opacity-55 hb-product-float" />
        </div>

        {/* Mobile floating doodle */}
        <div className="lg:hidden absolute top-4 left-4 pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.45, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <Decoration name="doodle-sparkle" className="w-6 h-6" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950 text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
            <ShoppingBag size={14} />
            <span>Doorstep Delivery Across Chennai</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-black text-[#1E100D] dark:text-white leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Ready to Order Happy Beginning?
          </h2>

          <p className="text-xs sm:text-sm text-[#604E4B] dark:text-slate-300 max-w-xl mx-auto font-light leading-relaxed">
            Visit our shop at Pari Salai, Mogappair East for warm takeaway, or order fresh layered bowl cakes and waffles directly to your doorstep via Swiggy and Zomato.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={SHOP_INFO.swiggyUrl}
              target="_blank"
              rel="noreferrer"
              className="sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#F39130] dark:bg-neutral-800 hover:bg-[#F07D10] text-white font-bold text-sm shadow-xl shadow-blue-900/20 border border-white/10 active:scale-95 transition-all"
            >
              <MapPin size={18} />
              <span>Order on Swiggy</span>
            </a>
            <a
              href={SHOP_INFO.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              className="sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#E23744] hover:bg-red-700 text-white font-bold text-sm shadow-xl shadow-red-900/20 active:scale-95 transition-all"
            >
              <ShoppingBag size={18} />
              <span>Order on Zomato</span>
            </a>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
