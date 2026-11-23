import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown, Sparkles, MessageCircle } from 'lucide-react'
import { FAQ_LIST, SHOP_INFO } from '../data/happyBeginningData'

export default function FAQSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className={`${hideHeader ? 'py-4 sm:py-6' : 'py-20'} relative scroll-mt-20`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Hidden on dedicated FAQ page) */}
        {!hideHeader && (
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-3">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>Got Questions?</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3E2F2C] dark:text-slate-300 font-light max-w-xl mx-auto">
              Everything you need to know about our bowl cakes, waffles, Choco Laban, and takeaway orders.
            </p>
          </div>
        )}

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {FAQ_LIST.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#015de4] shadow-lg bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl'
                    : 'border-white/70 dark:border-white/10 bg-white/75 dark:bg-neutral-900/70 backdrop-blur-md hover:border-blue-300 dark:hover:border-neutral-700 shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold text-[#015de4] dark:text-[#3b82f6] mt-0.5 bg-blue-50 dark:bg-blue-950/80 w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-2xs">
                      {index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#1E100D] dark:text-white leading-snug">
                      {faq.question}
                    </h3>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`text-[#015de4] dark:text-[#3b82f6] shrink-0 transition-transform duration-250 ease-out ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#3E2F2C] dark:text-slate-300 leading-relaxed sm:pl-15 border-t border-blue-50/60 dark:border-neutral-800/80">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Still Have Questions Banner with Frosted Glass */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-12 text-center p-8 sm:p-10 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-lg space-y-3"
        >
          <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center shadow-2xs">
            <HelpCircle size={24} />
          </div>
          <h4
            className="text-xl font-bold text-[#1E100D] dark:text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Have another question or planning a celebration?
          </h4>
          <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-md mx-auto font-light">
            Reach out to our team directly on WhatsApp. We’re always excited to help you celebrate sweet beginnings.
          </p>
          <div className="pt-2">
            <a
              href={SHOP_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#25D366] hover:bg-emerald-600 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/20 transition-all touch-manipulation"
            >
              <MessageCircle size={16} />
              <span>Message Us on WhatsApp</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
