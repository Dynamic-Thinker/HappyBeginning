import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import clsx from 'clsx'

type Category = 'All' | 'Desserts' | 'Milkshakes' | 'Specials'

interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  category: Exclude<Category, 'All'>
  image: string
}

const MENU_ITEMS: MenuItem[] = [
  // Desserts
  { id: 'creme-brulee', name: 'Crème Brûlée', description: 'Classic French vanilla custard with an artisan blowtorched caramel crust', price: '₹299', category: 'Desserts', image: '/images/creme-brulee.jpg' },
  { id: 'mango-sticky', name: 'Mango Sticky Rice', description: 'Warm coconut-infused sweet sticky rice with fresh Alphonso mango slices', price: '₹249', category: 'Desserts', image: '/images/mango-sticky.jpg' },
  { id: 'lava-cake', name: 'Chocolate Lava Cake', description: 'Decadent dark chocolate molten center served with rich cream and cocoa nibs', price: '₹319', category: 'Desserts', image: '/images/lava-cake.jpg' },
  { id: 'tiramisu', name: 'Tiramisu Cup', description: 'Espresso-dipped Italian savoiardi layered with whipped mascarpone cream', price: '₹279', category: 'Desserts', image: '/images/tiramisu.jpg' },
  { id: 'baklava', name: 'Pistachio Baklava', description: 'Crisp golden phyllo sheets soaked in blossom honey and roasted pistachios', price: '₹199', category: 'Desserts', image: '/images/baklava.jpg' },
  
  // Milkshakes
  { id: 'vanilla-shake', name: 'Madagascar Vanilla Bean', description: 'Infused with real vanilla bean seeds and topped with whipped cloud cream', price: '₹199', category: 'Milkshakes', image: '/images/vanilla-shake.jpg' },
  { id: 'caramel-shake', name: 'Salted Caramel Crunch', description: 'Slow-cooked golden caramel with Maldon sea salt and butterscotch pearls', price: '₹219', category: 'Milkshakes', image: '/images/caramel-shake.jpg' },
  { id: 'oreo-shake', name: 'Oreo Fudge Crumble', description: 'Crushed dark cocoa cookies blended with whole milk and chocolate drizzle', price: '₹229', category: 'Milkshakes', image: '/images/oreo-shake.jpg' },
  { id: 'strawberry-shake', name: 'Strawberry Bliss Shake', description: 'Fresh mountain strawberries churned with chilled sweet clotted cream', price: '₹189', category: 'Milkshakes', image: '/images/strawberry-shake.jpg' },
  { id: 'biscoff-shake', name: 'Lotus Biscoff Dream', description: 'Speculoos caramelized cookie butter with whipped cream and biscuit crunch', price: '₹239', category: 'Milkshakes', image: '/images/biscoff-shake.jpg' },
  
  // Specials
  { id: 'waffle', name: 'Belgian Berry Waffle', description: 'Crispy deep-pocket waffle loaded with organic berries and pure maple syrup', price: '₹349', category: 'Specials', image: '/images/waffle.jpg' },
  { id: 'crepe', name: 'Berry Suzette Crepe', description: 'Delicate French folded crêpes filled with warm berries and dusted with sugar', price: '₹299', category: 'Specials', image: '/images/berry-crepe.jpg' },
  { id: 'kunafa', name: 'Royal Cheese Kunafa', description: 'Golden spun pastry with gooey melted sweet cheese and crushed green pistachio', price: '₹279', category: 'Specials', image: '/images/pistachio-kunafa.jpg' },
  { id: 'cheesecake', name: 'New York Cheesecake Jar', description: 'Silky smooth baked cream cheese over a spiced buttery graham crust', price: '₹259', category: 'Specials', image: '/images/cheesecake.jpg' },
  { id: 'choco-lava-waffle', name: 'Choco Lava Waffle', description: 'Warm toasted waffle drenched in hot Belgian chocolate ganache and pearls', price: '₹379', category: 'Specials', image: '/images/choco-waffle.jpg' },
]

const CATEGORIES: Category[] = ['All', 'Desserts', 'Milkshakes', 'Specials']

export default function MenuShowcase() {
  const [activeTab, setActiveTab] = useState<Category>('All')
  const scrollRef = useRef<HTMLDivElement>(null)

  const filtered = activeTab === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === activeTab)

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' })
  }

  return (
    <section id="menu" className="py-24 relative" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
            <Sparkles size={14} />
            <span>Our Handcrafted Selection</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--color-text)', fontFamily: 'Playfair Display, serif' }}>
            Crafted with Passion
          </h2>
          <p className="mt-3 text-sm sm:text-base opacity-75 max-w-xl mx-auto" style={{ color: 'var(--color-text)' }}>
            Every creation is prepared fresh with high-grade dairy, Belgian chocolates, and seasonal fruits.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 sm:gap-3 mb-10 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={clsx(
                'px-6 py-2.5 text-xs font-bold tracking-wide rounded-full transition-all duration-200 cursor-pointer',
                activeTab === cat
                  ? 'bg-[#015de4] text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white/80 dark:bg-gray-800/80 text-[#1e293b] dark:text-gray-200 hover:text-[#015de4] border border-blue-100 dark:border-gray-700'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Carousel Container with Generous Top/Bottom Padding to Prevent Hover Clipping */}
        <div className="relative group/carousel">
          {/* Scroll Left Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-xl flex items-center justify-center hover:bg-[#015de4] hover:text-white transition-all duration-200 border border-blue-50 dark:border-gray-700 cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft size={22} className="text-[#015de4] dark:text-[#3b82f6] group-hover:text-white" />
          </button>

          {/* Card Scroll Track with pt-8 and pb-10 so cards hover freely without being cut off */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pt-8 pb-12 px-3 scroll-smooth snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="flex-none w-80 snap-start rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 ease-out cursor-pointer hover:-translate-y-4 hover:scale-[1.02] border border-blue-100/60 dark:border-blue-900/40"
                  style={{ backgroundColor: 'var(--color-surface)' }}
                >
                  {/* Image (NO HB LOGO OVERLAY - completely clean appetizing food photo) */}
                  <div className="relative h-52 overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-108"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/gallery-1.jpg'
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-[#015de4]/90 backdrop-blur-sm text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
                      {item.category}
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-1.5" style={{ color: 'var(--color-text)', fontFamily: 'Playfair Display, serif' }}>
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed opacity-70 mb-5 min-h-[36px]" style={{ color: 'var(--color-text)' }}>
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                      <span className="text-[#015de4] dark:text-[#3b82f6] text-lg font-black" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {item.price}
                      </span>
                      <button
                        onClick={() => alert(`Added ${item.name} to sweet bag!`)}
                        className="bg-[#015de4] hover:bg-[#013ec4] text-white text-xs font-bold px-4 py-2 rounded-full transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                      >
                        Order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Scroll Right Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-xl flex items-center justify-center hover:bg-[#015de4] hover:text-white transition-all duration-200 border border-blue-50 dark:border-gray-700 cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight size={22} className="text-[#015de4] dark:text-[#3b82f6] group-hover:text-white" />
          </button>
        </div>
      </div>
    </section>
  )
}
