import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShoppingBag, MapPin, Clock, MessageCircle, ShieldCheck, Heart, ExternalLink, HelpCircle } from 'lucide-react'
import HeroSection from '../sections/HeroSection'
import { MENU_CATEGORIES, BESTSELLER_ITEMS, SHOP_INFO, FAQ_LIST } from '../data/happyBeginningData'

export default function HomePage() {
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
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* 1. Hero Section with Signature Dessert Carousel & CTAs */}
      <HeroSection />

      {/* 2. Factual Brand Intro Box (from PDF Section 3) */}
      <section className="py-16 sm:py-20 relative border-b border-blue-100/60 dark:border-neutral-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-900/40 text-xs font-bold uppercase tracking-wider text-[#015de4] dark:text-[#3b82f6]">
            <Heart size={14} className="fill-[#015de4]" />
            <span>Welcome to Happy Beginning</span>
          </div>

          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-snug"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            A Chennai Dessert Brand Born in Mogappair East
          </h2>

          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-light leading-relaxed max-w-4xl mx-auto">
            Happy Beginning is a dessert shop on Pari Salai in Mogappair East, Chennai, founded by{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">Ambika and Hari Haran</strong>. We make layered bowl cakes, chocolate-loaded waffles, brownie dessert cups, mini pancakes and Choco Laban bowls. We are near the 7H bus depot, opposite A2B, and open from 2 PM to 11 PM. Take away from the shop, or order through Zomato and District.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <Link
              to="/about/"
              className="inline-flex items-center gap-1 text-[#015de4] dark:text-[#3b82f6] hover:underline"
            >
              <span>Read Ambika &amp; Hari Haran’s Story</span>
              <ArrowRight size={14} />
            </Link>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <Link
              to="/locations/mogappair-east/"
              className="inline-flex items-center gap-1 text-[#015de4] dark:text-[#3b82f6] hover:underline"
            >
              <span>Visit Us in Mogappair East</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Five Dedicated Menu Category Cards with Explore Buttons (from PDF Section 3) */}
      <section className="py-24 relative" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Explore Our Menu</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Explore by Category
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 font-light">
              Click any category card below to browse our complete collection and dedicated flavours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_CATEGORIES.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Category Image */}
                <div className="relative h-64 overflow-hidden bg-slate-50 dark:bg-neutral-800">
                  <img
                    src={cat.coverImage}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                    }}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#015de4] text-white shadow-md">
                    {cat.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-extrabold text-xs shadow-md">
                    From {cat.startingPrice}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#015de4] transition-colors leading-tight mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {/* Explore Button Linking to Dedicated Page */}
                  <div className="pt-4 border-t border-slate-100 dark:border-neutral-800">
                    <Link
                      to={`/menu/${cat.slug}/`}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 hover:bg-[#015de4] hover:text-white dark:hover:bg-[#015de4] text-[#015de4] dark:text-[#3b82f6] text-xs font-bold transition-all duration-200"
                    >
                      <span>Explore {cat.title}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Quick Browse All Card */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-[#015de4] to-[#013ec4] text-white flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
                  Full Catalogue
                </span>
                <h3 className="text-3xl font-black" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Browse All Desserts
                </h3>
                <p className="text-sm text-white/80 font-light leading-relaxed">
                  View our comprehensive menu index featuring all 11 bowl cakes, 5 laban bowls, 8 brownie cups, 14 waffles, stick waffles, and mini pancakes.
                </p>
              </div>

              <div className="pt-6">
                <Link
                  to="/menu/"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-white text-[#015de4] font-bold text-sm shadow-md hover:bg-blue-50 active:scale-98 transition-all"
                >
                  <span>Open Complete Menu</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Customer Bestsellers Section (from PDF Section 3) */}
      <section className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Customer Favourites</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Signature Bestsellers
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light">
              Trippy Triple Chocolate Bowl Cake, Belgium Bowl Cake, Signature Bowl Cake, Triple Choco Delight, Triple Addiction Laban, and Pista Nutella Dream.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {BESTSELLER_ITEMS.map((item, i) => (
              <div
                key={item.id}
                className="relative h-96 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-blue-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col justify-end"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#015de4] text-white shadow-md">
                    {item.badge || 'Bestseller'}
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-xl text-xs font-black bg-white/90 dark:bg-black/90 backdrop-blur-md text-slate-900 dark:text-white shadow-md">
                    {item.priceDisplay}
                  </span>
                </div>

                <div className="relative z-10 p-6 text-white space-y-3">
                  <h3 className="text-2xl font-black text-white leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 line-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>

                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <a
                      href={SHOP_INFO.zomatoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#E23744] hover:bg-red-600 text-white text-xs font-bold transition-all active:scale-95 shadow-md"
                    >
                      <ShoppingBag size={14} />
                      <span>Zomato</span>
                    </a>
                    <a
                      href={SHOP_INFO.districtUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold transition-all active:scale-95 shadow-md border border-white/20"
                    >
                      <Sparkles size={14} className="text-amber-400" />
                      <span>District</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Why People Choose Us (from PDF Section 3) */}
      <section className="py-20 relative border-t border-b border-blue-100/60 dark:border-neutral-800 bg-blue-50/50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
              Quality &amp; Care
            </span>
            <h2
              className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Why People Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Playful Flavours</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Playful flavour combinations and attractive takeaway presentation that looks as good as it tastes.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Real Affordability</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Affordable desserts for students, families, and office groups, with stick waffles from ₹49 and bowl cakes from ₹120.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Daily Freshness &amp; Hygiene</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Freshly made desserts prepared in small batches with quality ingredients and strict hygiene standards.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold">
                4
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Parcel-Safe Chocolate</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                A takeaway tip: ask for Parcel-Safe Chocolate when you take desserts away for the best taste on the go.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Find Us & Location Summary Banner (from PDF Section 3) */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                Visit Us in Person
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Block 10, Pari Salai, Mogappair East
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-light max-w-xl">
                Near 7H bus depot, opposite A2B • Open 2:00 PM to 11:00 PM every day. We serve dessert lovers across Mogappair, Nolambur, Padi, and Anna Nagar.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/locations/mogappair-east/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                <MapPin size={16} />
                <span>View Map &amp; Directions</span>
              </Link>
              <a
                href={`tel:${SHOP_INFO.phoneCall}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 text-slate-900 dark:text-white font-bold text-xs active:scale-95 transition-all"
              >
                <span>Call Store ({SHOP_INFO.phonePrimary})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Quick FAQ Preview (Link to /faq/) */}
      <section className="py-16 relative border-t border-slate-200/60 dark:border-neutral-800" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <HelpCircle className="w-10 h-10 mx-auto text-[#015de4]" />
          <h2 className="text-3xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            Got Questions About Our Desserts?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 font-light max-w-lg mx-auto">
            Read our direct answers on bowl cake sizing, Choco Laban ingredients, allergen information, and online delivery.
          </p>
          <div className="pt-2">
            <Link
              to="/faq/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] dark:text-[#3b82f6] hover:bg-[#015de4] hover:text-white dark:hover:bg-[#015de4] text-xs font-bold transition-all"
            >
              <span>View All 16 Frequently Asked Questions</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
