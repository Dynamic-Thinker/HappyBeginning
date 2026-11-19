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
  { id: '1', image: '/images/gallery-1.jpg', title: 'Artisan Berry Tart', category: 'Handcrafted Pastry', span: 'col-span-1' },
  { id: '2', image: '/images/gallery-2.jpg', title: 'Caramel Macchiato Parfait', category: 'Signature Dessert', span: 'col-span-1 sm:col-span-2 lg:col-span-2' },
  { id: '3', image: '/images/gallery-3.jpg', title: 'Golden Bakery Selection', category: 'Morning Bakes', span: 'col-span-1' },
  { id: '4', image: '/images/strawberry-shake.jpg', title: 'Strawberry Bliss Shake', category: 'Chilled Milkshake', span: 'col-span-1' },
  { id: '5', image: '/images/lava-cake.jpg', title: 'Molten Ganache Cake', category: 'Chocolate Indulgence', span: 'col-span-1' },
  { id: '6', image: '/images/gallery-4.jpg', title: 'Baklava & Kunafa Platter', category: 'Royal Delights', span: 'col-span-1 sm:col-span-2 lg:col-span-2' },
  { id: '7', image: '/images/pistachio-kunafa.jpg', title: 'Pistachio Kunafa Crunch', category: 'Artisan Signature', span: 'col-span-1 sm:col-span-2 lg:col-span-2' },
  { id: '8', image: '/images/creme-brulee.jpg', title: 'French Creme Brulee', category: 'Chef Special', span: 'col-span-1' },
  { id: '9', image: '/images/biscoff-shake.jpg', title: 'Lotus Biscoff Shake', category: 'Thick Milkshake', span: 'col-span-1' },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Visual Feast</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-black mt-2 mb-4 text-[#015de4] dark:text-[#3b82f6]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            A Feast for the Eyes
          </h2>
          <p
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light"
          >
            Explore our handcrafted moments of sweetness, freshly served every single day.
          </p>
        </div>

        {/* Dynamic Mosaic Grid with Varied Dimensions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.07 }}
              className={`relative group rounded-3xl overflow-hidden shadow-md hover:shadow-2xl cursor-pointer h-72 sm:h-84 border-2 border-blue-100 dark:border-blue-900/40 flex flex-col justify-end ${item.span || ''}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                }}
              />

              {/* Pure White Elegant Banner with Cobalt Blue Typography */}
              <div className="relative z-10 m-3 sm:m-4 p-4 rounded-2xl bg-white shadow-xl border-2 border-blue-100 dark:bg-[#111827] dark:border-blue-900 transition-all duration-300 group-hover:border-[#015de4]">
                <span className="text-[#015de4] dark:text-[#3b82f6] text-[10px] sm:text-xs font-bold uppercase tracking-wider block mb-0.5">
                  {item.category}
                </span>
                <h3
                  className="text-[#015de4] dark:text-white font-black text-base sm:text-lg leading-tight"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
