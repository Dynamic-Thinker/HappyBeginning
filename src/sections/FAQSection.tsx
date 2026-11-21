import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react'
import { FAQ_LIST, SHOP_INFO } from '../data/happyBeginningData'

export default function FAQSection({ hideHeader = false }: { hideHeader?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className={`${hideHeader ? 'py-6 sm:py-8' : 'py-24'} relative scroll-mt-20`} style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading (Hidden on dedicated FAQ page) */}
        {!hideHeader && (
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles size={14} />
              <span>Got Questions?</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black text-[#015de4] dark:text-[#3b82f6]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 font-light max-w-xl mx-auto">
              Everything you need to know about our bowl cakes, waffles, Choco Laban, and takeaway orders.
            </p>
          </div>
        )}

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_LIST.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#015de4] shadow-md bg-white dark:bg-neutral-900'
                    : 'border-slate-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 hover:border-blue-300 dark:hover:border-neutral-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#015de4] transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold text-[#015de4] dark:text-[#3b82f6] mt-0.5 bg-blue-50 dark:bg-blue-950/60 w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {faq.question}
                    </h3>
                  </div>

                  <ChevronDown
                    size={20}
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
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pl-15 border-t border-slate-100 dark:border-neutral-800/80">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 text-center p-8 rounded-3xl bg-blue-50 dark:bg-neutral-900/80 border border-blue-100 dark:border-neutral-800">
          <HelpCircle className="w-8 h-8 mx-auto text-[#015de4] mb-3" />
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Have another question or planning a celebration?
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-5">
            Reach out to our team directly on WhatsApp. We’re always excited to help you celebrate sweet beginnings.
          </p>
          <a
            href={SHOP_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#015de4] text-white text-sm font-semibold shadow-md hover:bg-blue-700 active:scale-98 transition-all"
          >
            Message Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
