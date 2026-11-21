import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Sparkles, Phone, MessageCircle } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function StickyMobileOrderBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show only after scrolling down 300px
      if (window.scrollY > 300) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden px-4 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-white/95 dark:bg-black/95 backdrop-blur-xl border-t border-slate-200 dark:border-neutral-800 shadow-2xl"
        >
          <div className="max-w-md mx-auto flex items-center gap-2">
            {/* Zomato Order Button */}
            <a
              href={SHOP_INFO.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#E23744] active:scale-95 text-white font-bold text-xs shadow-md shadow-red-500/20 transition-transform"
            >
              <ShoppingBag size={15} />
              <span>Zomato</span>
            </a>

            {/* District Order Button */}
            <a
              href={SHOP_INFO.districtUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#1C1C24] dark:bg-[#2A2B36] active:scale-95 text-white font-bold text-xs shadow-md border border-white/10 transition-transform"
            >
              <Sparkles size={15} className="text-amber-400" />
              <span>District</span>
            </a>

            {/* Quick Call */}
            <a
              href={`tel:${SHOP_INFO.phoneCall}`}
              className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-neutral-800 text-[#015de4] dark:text-[#3b82f6] border border-blue-100 dark:border-neutral-700 flex items-center justify-center active:scale-95 transition-transform shrink-0"
              aria-label="Call Happy Beginning"
            >
              <Phone size={18} />
            </a>

            {/* Quick WhatsApp */}
            <a
              href={SHOP_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-[#25D366] border border-emerald-200 dark:border-emerald-800 flex items-center justify-center active:scale-95 transition-transform shrink-0"
              aria-label="WhatsApp Happy Beginning"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
