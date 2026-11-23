import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ShoppingBag, Eye } from 'lucide-react'
import { MenuItem, SHOP_INFO } from '../../data/happyBeginningData'

interface ProductGridProps {
  items: MenuItem[]
  fallbackImage?: string
  portionLabel?: string
  badgeLabel?: string
}

export default function ProductGridWithMobileModal({
  items,
  fallbackImage = '/assets/menu/bowl-cakes/signature_bowl_cake.png',
  portionLabel = 'Handcrafted Dessert',
  badgeLabel = 'In-Store & Takeaway',
}: ProductGridProps) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null)
    }
    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedItem])

  return (
    <>
      {/* 1. Mobile-Native Compact 2-Column Grid (< sm screens) */}
      <div className="grid grid-cols-2 gap-3 sm:hidden">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.3, delay: (index % 6) * 0.04 }}
            onClick={() => setSelectedItem(item)}
            className="group/mob rounded-2xl overflow-hidden bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-xs hover:shadow-md active:scale-97 transition-all cursor-pointer flex flex-col justify-between p-2.5 touch-manipulation select-none"
          >
            {/* Compact Product Image */}
            <div className="relative h-28 w-full rounded-xl overflow-hidden bg-slate-50 dark:bg-neutral-800 shrink-0">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover/mob:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackImage
                }}
              />

              {item.badge && (
                <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#015de4] text-white shadow-xs">
                  {item.badge}
                </div>
              )}

              {/* Tap to expand hint badge */}
              <div className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 backdrop-blur-xs text-white flex items-center justify-center opacity-85">
                <Eye size={12} />
              </div>
            </div>

            {/* Product Meta */}
            <div className="mt-2 flex-1 flex flex-col justify-between">
              <div>
                <h3
                  className="text-xs font-bold text-[#1E100D] dark:text-white line-clamp-2 leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.name}
                </h3>
              </div>

              <div className="mt-2 pt-1.5 border-t border-slate-100/80 dark:border-neutral-800 flex items-center justify-between text-xs">
                <span className="font-black text-[#015de4] dark:text-[#3b82f6]">
                  {item.priceDisplay}
                </span>
                <span className="text-[10px] text-[#604E4B] dark:text-slate-400 font-semibold">
                  Tap for details
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. Desktop Full-Size Responsive Grid (>= sm screens) */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.35, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedItem(item)}
            className="group rounded-3xl overflow-hidden bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(1,93,228,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
          >
            {/* Product Photo */}
            <div className="relative h-64 overflow-hidden bg-slate-50 dark:bg-neutral-800">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackImage
                }}
              />

              {item.badge && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#015de4] text-white shadow-md">
                  {item.badge}
                </div>
              )}

              <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-black text-sm shadow-md">
                {item.priceDisplay}
              </div>
            </div>

            {/* Item Info */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3
                  className="text-xl font-bold text-[#1E100D] dark:text-white mb-2 leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 leading-relaxed font-light mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100/80 dark:border-neutral-800 flex items-center justify-between text-xs text-[#604E4B] dark:text-slate-400 font-medium">
                <span>{portionLabel}</span>
                <span className="text-[#015de4] dark:text-[#3b82f6] font-semibold">{badgeLabel}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3. Portaled Full-Card Modal (Opens when clicked from mobile or desktop) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedItem && (
              <div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md"
                onClick={() => setSelectedItem(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 20 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-sm sm:max-w-md rounded-3xl overflow-hidden bg-white/95 dark:bg-neutral-900/95 backdrop-blur-2xl border-2 border-white/90 dark:border-white/15 shadow-2xl flex flex-col max-h-[90vh]"
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center shadow-md active:scale-95 transition-all cursor-pointer"
                    aria-label="Close details"
                  >
                    <X size={18} />
                  </button>

                  {/* High-Res Product Image */}
                  <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-slate-50 dark:bg-neutral-800 shrink-0">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = fallbackImage
                      }}
                    />

                    {selectedItem.badge && (
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#015de4] text-white shadow-md">
                        {selectedItem.badge}
                      </div>
                    )}

                    <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md text-white font-black text-sm shadow-md">
                      {selectedItem.priceDisplay}
                    </div>
                  </div>

                  {/* Detailed Description & Meta */}
                  <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
                        {portionLabel}
                      </span>
                      <h2
                        className="text-2xl font-black text-[#1E100D] dark:text-white mt-0.5 leading-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {selectedItem.name}
                      </h2>
                    </div>

                    <p className="text-sm text-[#3E2F2C] dark:text-slate-200 font-light leading-relaxed">
                      {selectedItem.description}
                    </p>

                    <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-neutral-800/60 border border-blue-100/60 dark:border-neutral-700/60 text-xs text-[#604E4B] dark:text-slate-300 space-y-1">
                      <div className="flex items-center justify-between font-bold text-[#1E100D] dark:text-white">
                        <span>Preparation: Fresh Daily</span>
                        <span className="text-[#015de4] dark:text-[#3b82f6]">100% Quality</span>
                      </div>
                      <p className="text-[11px] font-normal leading-normal">
                        Available for in-store dining at Mogappair East and takeaway with Parcel-Safe Chocolate packaging.
                      </p>
                    </div>

                    {/* Order Action Buttons */}
                    <div className="pt-2 flex items-center gap-2.5">
                      <a
                        href={SHOP_INFO.zomatoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 px-4 rounded-2xl bg-[#E23744] hover:bg-red-700 active:scale-97 text-white text-xs font-bold shadow-md flex items-center justify-center gap-1.5 transition-all"
                      >
                        <ShoppingBag size={15} />
                        <span>Zomato</span>
                      </a>
                      <a
                        href={SHOP_INFO.districtUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 px-4 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black active:scale-97 text-white text-xs font-bold shadow-md border border-white/10 flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Sparkles size={15} className="text-amber-400" />
                        <span>District</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
