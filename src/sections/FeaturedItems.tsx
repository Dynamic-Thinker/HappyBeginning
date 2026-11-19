import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

interface FeaturedItem {
  id: string
  name: string
  description: string
  image: string
  badge?: string
}

const FEATURED: FeaturedItem[] = [
  { id: 'lava-cake', name: 'Chocolate Lava Cake', description: 'Warm molten-centre perfection — served with a scoop of Madagascar vanilla gelato and a dusting of cacao', image: '/images/lava-cake.jpg', badge: 'Fan Favourite' },
  { id: 'biscoff-shake', name: 'Lotus Biscoff Shake', description: 'Silky caramelised biscuit spread blended with chilled cream — an indulgence unlike any other', image: '/images/biscoff-shake.jpg', badge: 'Best Seller' },
  { id: 'choco-waffle', name: 'Belgian Chocolate Waffle', description: 'Three deep-pocket Belgian waffle layers stacked with melted Belgian chocolate and chocolate pearls', image: '/images/choco-waffle.jpg', badge: 'Signature' },
  { id: 'kunafa', name: 'Pistachio Cheese Kunafa', description: 'Crisp shredded phyllo filled with creamy sweet cheese and soaked in fragrant blossom syrup', image: '/images/pistachio-kunafa.jpg', badge: 'Middle Eastern' },
  { id: 'tiramisu', name: 'Tiramisu Cup', description: 'Espresso-dipped Italian ladyfingers layered with whipped mascarpone and dusted with Belgian cocoa', image: '/images/tiramisu.jpg', badge: 'Italian Classic' },
  { id: 'mango-sticky', name: 'Mango Sticky Rice', description: 'Lusciously sweet Alphonso mango wedges laid over warm coconut-infused sweet sticky rice', image: '/images/mango-sticky.jpg', badge: 'Thai Special' },
]

export default function FeaturedItems() {
  return (
    <section id="featured" className="pt-24 pb-20 relative scroll-mt-16" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Highlights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Signature Collection
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            The icons that made Happy Beginning famous across the city.
          </p>
        </div>

        {/* Grid - Cobalt & White Aesthetic, ZERO black shades in Light Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-92 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group border border-blue-100 dark:border-blue-900/40"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                }}
              />

              {/* Cobalt Feel Laban Gradient Overlay (NOT black) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#015de4]/90 via-[#015de4]/35 to-transparent" />
              
              {/* Category Badge label */}
              {item.badge && (
                <div className="absolute top-5 left-5 bg-white text-[#015de4] text-xs font-extrabold tracking-wider px-4 py-1.5 rounded-full shadow-md">
                  {item.badge}
                </div>
              )}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <h3 className="text-2xl font-black mb-2 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-blue-50 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
