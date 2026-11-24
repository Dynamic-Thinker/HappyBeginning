import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles } from 'lucide-react'
import { SHOP_INFO } from '../../data/happyBeginningData'

interface OrderCtaSectionProps {
  badge?: string
  title?: string
  subtitle?: string
}

export default function OrderCtaSection({
  badge = 'Online Delivery & Takeaway',
  title = 'Ready to Place Your Order?',
  subtitle = 'Enjoy our fresh handcrafted desserts at our Mogappair East counter, or order online directly through Zomato and District.',
}: OrderCtaSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mt-16 p-8 sm:p-12 rounded-3xl bg-white/85 dark:bg-[#0c1630]/85 backdrop-blur-xl border border-[#241411]/8 dark:border-white/10 text-center space-y-5 shadow-lg"
    >
      <span className="text-xs font-bold uppercase tracking-widest text-[#015de4] dark:text-[#3b82f6]">
        {badge}
      </span>
      <h3
        className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {title}
      </h3>
      <p className="text-sm text-[#3E2F2C] dark:text-slate-300 max-w-lg mx-auto font-light leading-relaxed">
        {subtitle}
      </p>
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={SHOP_INFO.zomatoUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[44px] rounded-2xl bg-[#E23744] hover:bg-[#c92834] text-white text-xs font-bold shadow-md active:scale-95 transition-all"
        >
          <ShoppingBag size={16} />
          <span>Order on Zomato</span>
        </a>
        <a
          href={SHOP_INFO.districtUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[44px] rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black text-white text-xs font-bold shadow-md border border-white/10 active:scale-95 transition-all"
        >
          <Sparkles size={16} className="text-amber-400" />
          <span>Order on District</span>
        </a>
      </div>
    </motion.div>
  )
}
