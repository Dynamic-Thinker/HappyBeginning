import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, MessageCircle, Calendar, Users, Cake } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

interface PartyOrdersModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PartyOrdersModal({ isOpen, onClose }: PartyOrdersModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 active:scale-95 transition-all"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={16} />
              <span>Celebrations &amp; Gatherings</span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-3"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Party &amp; Bulk Dessert Orders
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-6">
              Whether you are planning a birthday party, corporate gathering, or family celebration, Happy Beginning provides customized dessert assortments of bowl cakes, truffle brownie cups, and mini pancakes.
            </p>

            {/* How it Works Cards */}
            <div className="space-y-3 mb-6 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-blue-50/70 dark:bg-neutral-800/60 border border-blue-100 dark:border-neutral-800">
                <Calendar className="w-5 h-5 text-[#015de4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">1. Share Your Event Date &amp; Guest Count</span>
                  <p className="text-slate-500 mt-0.5">Let us know how many guests you are treating and your preferred date.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-blue-50/70 dark:bg-neutral-800/60 border border-blue-100 dark:border-neutral-800">
                <Cake className="w-5 h-5 text-[#015de4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">2. Pick Your Favourite Flavours</span>
                  <p className="text-slate-500 mt-0.5">Choose from our 11 bowl cakes, truffle cups, or mini pancake platters.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-blue-50/70 dark:bg-neutral-800/60 border border-blue-100 dark:border-neutral-800">
                <Users className="w-5 h-5 text-[#015de4] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">3. Fresh Batch Coordination</span>
                  <p className="text-slate-500 mt-0.5">We will confirm notice required and arrange timely pickup or delivery.</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp CTA */}
            <a
              href="https://wa.me/919080488727?text=Hi%20Happy%20Beginning,%20I%20would%20like%20to%20inquire%20about%20a%20party%20or%20bulk%20dessert%20order!"
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#25D366] text-white font-bold text-sm shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 active:scale-98 transition-all"
            >
              <MessageCircle size={18} />
              <span>Message Us on WhatsApp (+91 90804 88727)</span>
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
