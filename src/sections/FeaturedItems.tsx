import { motion } from 'framer-motion'
import { Sparkles, ShoppingBag, ExternalLink } from 'lucide-react'
import { BESTSELLER_ITEMS, SHOP_INFO } from '../data/happyBeginningData'

export default function FeaturedItems() {
  return (
    <section id="highlights" className="pt-24 pb-20 relative scroll-mt-16" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Customer Favourites</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Signature Bestsellers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            The iconic dessert creations that made Happy Beginning the sweet talk of Mogappair East.
          </p>
        </div>

        {/* Highlights Grid with Cobalt & Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {BESTSELLER_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="relative h-96 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-blue-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col justify-end"
            >
              {/* Product Background Image */}
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/menu/bowl-cakes/signature_bowl_cake.png'
                }}
              />

              {/* Gradient Overlay for legible text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Top Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#015de4] text-white shadow-md">
                  {item.badge || 'Bestseller'}
                </span>
              </div>

              {/* In-store Price Top Right */}
              <div className="absolute top-4 right-4 z-10">
                <span className="px-3 py-1 rounded-xl text-xs font-black bg-white/90 dark:bg-black/90 backdrop-blur-md text-slate-900 dark:text-white shadow-md">
                  {item.priceDisplay}
                </span>
              </div>

              {/* Card Footer Content */}
              <div className="relative z-10 p-6 text-white space-y-3">
                <h3 className="text-2xl font-black text-white leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 line-clamp-2 leading-relaxed font-light">
                  {item.description}
                </p>

                {/* Direct Order Actions */}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
