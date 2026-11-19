import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  image: string
  badge?: string
}

interface CategorySectionProps {
  id: string
  title: string
  subtitle: string
  items: MenuItem[]
}

export default function CategorySection({ id, title, subtitle, items }: CategorySectionProps) {
  return (
    <section id={id} className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Curated Collection</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {title}
          </h2>
          <p
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light"
          >
            {subtitle}
          </p>
        </div>

        {/* Responsive Grid View of Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 ease-out cursor-pointer hover:-translate-y-3 hover:scale-[1.02] border-2 border-blue-100 dark:border-blue-900/40 bg-white dark:bg-[#111827]"
            >
              {/* Product Photo - Clean, Delicious, NO black overlays, NO logos */}
              <div className="relative h-56 overflow-hidden bg-slate-50 dark:bg-slate-900">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-108"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                  }}
                />
                {item.badge && (
                  <div className="absolute top-4 left-4 bg-[#015de4] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                    {item.badge}
                  </div>
                )}
              </div>

              {/* Card Body with High Contrast Text */}
              <div className="p-7">
                <h3
                  className="font-black text-2xl mb-2 text-[#015de4] dark:text-blue-300"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-6 min-h-[42px] font-normal">
                  {item.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-blue-50 dark:border-gray-800">
                  <div className="flex items-baseline gap-0.5 text-[#015de4] dark:text-[#3b82f6]">
                    <span className="font-sans font-bold text-base">₹</span>
                    <span className="font-sans font-black text-2xl tracking-tight">
                      {item.price.replace('₹', '')}
                    </span>
                  </div>
                  <button
                    onClick={() => alert(`Added ${item.name} to order!`)}
                    className="bg-[#015de4] hover:bg-[#013ec4] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
