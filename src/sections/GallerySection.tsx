import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

interface GalleryItem {
  id: string
  image: string
  title: string
  category: string
  span?: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', image: '/images/gallery-1.jpg', title: 'Artisan Berry Tart', category: 'Handcrafted Pastry', span: 'col-span-1 row-span-1' },
  { id: '2', image: '/images/gallery-2.jpg', title: 'Caramel Macchiato Parfait', category: 'Signature Dessert', span: 'col-span-1 sm:col-span-2 row-span-1' },
  { id: '3', image: '/images/gallery-3.jpg', title: 'Golden Bakery Selection', category: 'Morning Bakes', span: 'col-span-1 row-span-1' },
  { id: '4', image: '/images/strawberry-shake.jpg', title: 'Strawberry Bliss Shake', category: 'Chilled Milkshake', span: 'col-span-1 row-span-1' },
  { id: '5', image: '/images/lava-cake.jpg', title: 'Molten Ganache Cake', category: 'Chocolate Indulgence', span: 'col-span-1 row-span-1' },
  { id: '6', image: '/images/gallery-4.jpg', title: 'Baklava & Kunafa Platter', category: 'Royal Delights', span: 'col-span-1 sm:col-span-2 row-span-1' },
  { id: '7', image: '/images/creme-brulee.jpg', title: 'French Crème Brûlée', category: 'Chef Special', span: 'col-span-1 row-span-1' },
  { id: '8', image: '/images/biscoff-shake.jpg', title: 'Lotus Biscoff Shake', category: 'Thick Milkshake', span: 'col-span-1 row-span-1' },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Visual Feast</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold mt-2 mb-4"
            style={{ color: 'var(--color-text)', fontFamily: 'Playfair Display, serif' }}
          >
            A Feast for the Eyes
          </h2>
          <p
            className="text-base sm:text-lg opacity-75"
            style={{ color: 'var(--color-text)' }}
          >
            Explore our handcrafted moments of sweetness, freshly served every single day.
          </p>
        </div>

        {/* Mosaic Grid (NO HB LOGO WATERMARKS) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`relative group rounded-3xl overflow-hidden shadow-md cursor-pointer h-72 sm:h-80 ${item.span || ''}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                }}
              />

              {/* Gradient & hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[#00aaff] text-xs font-semibold uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-white font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.title}
                </h3>
                <span className="text-white/80 text-xs mt-1">Happy Beginning Crafted</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
