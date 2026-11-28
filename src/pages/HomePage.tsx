import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag, MapPin, HelpCircle, Car, Wifi } from 'lucide-react'
import HeroHomeSection from '../components/home/HeroHomeSection'
import BestsellerRevolvingSlide1 from '../components/home/BestsellerRevolvingSlide1'
import BrandStorySlide2 from '../components/home/BrandStorySlide2'
import RotatingStandSlide3 from '../components/home/RotatingStandSlide3'
import { Decoration } from '../components/DecorativeElements'
import { SHOP_INFO } from '../data/happyBeginningData'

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
