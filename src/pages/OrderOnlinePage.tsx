import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Sparkles, MessageCircle, Navigation, Clock, ShieldCheck, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function OrderOnlinePage() {
  useEffect(() => {
    document.title = 'Order Happy Beginning Desserts Online | Zomato & District | Mogappair'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Order bowl cakes, waffles and laban bowls from Happy Beginning, Mogappair East, on Zomato or District, or take away from the shop.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Instant Delivery &amp; Takeaway"
        title="Order Online in Mogappair"
        subtitle="Order our layered bowl cakes, chocolate waffles, and viral Choco Laban bowls on Zomato or District, or message us on WhatsApp."
        breadcrumbs={[{ label: 'Order Online' }]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        {/* Intro Guidance from PDF */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Order our bowl cakes, waffles and laban bowls on Zomato or District, or message us on WhatsApp. To take away, visit our Mogappair East shop between 2 PM and 11 PM. Delivery areas depend on the app, so enter your address on Zomato or District to check.
          </p>
        </div>

        {/* Dual Ordering Portals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Zomato Portal */}
          <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border-2 border-red-100 dark:border-red-950/60 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#E23744] text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-red-500/25">
                Z
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Order on Zomato
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                Direct doorstep delivery across Mogappair East, Mogappair West, Nolambur, Anna Nagar West, and surrounding Chennai localities.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li>• Live GPS order tracking</li>
                <li>• Instant discounts and bank offers</li>
                <li>• Tamper-proof secure packaging</li>
              </ul>
            </div>

            <a
              href={SHOP_INFO.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#E23744] hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-500/20 active:scale-98 transition-all"
            >
              <ShoppingBag size={18} />
              <span>Launch Zomato Menu</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* District Portal */}
          <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border-2 border-slate-200 dark:border-neutral-800 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 text-white flex items-center justify-center font-black text-2xl shadow-lg border border-white/10">
                <Sparkles size={26} className="text-amber-400" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Order on District
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                Explore our full dining, dessert counter, and takeaway catalogue with exclusive District member offers.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li>• Verified customer reviews &amp; photos</li>
                <li>• Quick pre-orders for pickup</li>
                <li>• Exclusive app deals</li>
              </ul>
            </div>

            <a
              href={SHOP_INFO.districtUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-[#1C1C24] dark:bg-neutral-800 hover:bg-black text-white font-bold text-sm shadow-lg border border-white/10 active:scale-98 transition-all"
            >
              <Sparkles size={18} className="text-amber-400" />
              <span>Launch District Page</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* In-Store Takeaway & WhatsApp Option */}
        <div className="p-8 rounded-3xl bg-blue-50/70 dark:bg-neutral-900/80 border border-blue-100 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <MessageCircle className="text-[#25D366]" size={20} />
              <span>Prefer WhatsApp Takeaway Pre-order?</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light max-w-xl">
              Message our counter in advance and we’ll have your bowl cakes and waffles freshly packed and ready when you arrive. Ask for Parcel-Safe Chocolate!
            </p>
          </div>

          <a
            href={SHOP_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs shadow-md active:scale-98 transition-all shrink-0"
          >
            <MessageCircle size={16} />
            <span>Pre-order on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}
