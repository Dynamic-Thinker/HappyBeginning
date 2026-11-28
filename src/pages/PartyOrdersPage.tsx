import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Gift, Sparkles, Clock } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function PartyOrdersPage() {
  useEffect(() => {
    document.title = 'Party & Bulk Orders | Happy Beginning Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Celebration boxes, birthday party desserts, and bulk orders of bowl cakes and mini pancakes at Happy Beginning Mogappair East.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-24 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="party" />

      <div className="relative z-10">
        <PageHeader
          badge="Celebrations & Bulk Orders"
          title="Party and Bulk Orders"
          subtitle="Make your birthdays, office events, and family celebrations memorable with customized boxes of bowl cakes and mini pancakes."
          breadcrumbs={[{ label: 'Party Orders' }]}
        />

        <div id="party-packages" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-8">
          {/* Coming Soon / In Progress Alert Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-8 rounded-3xl bg-amber-50/90 dark:bg-amber-950/40 backdrop-blur-md border-2 border-amber-200/80 dark:border-amber-900/60 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 font-black text-xl shadow-2xs">
                <Clock size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-200/90 dark:bg-amber-900 text-amber-900 dark:text-amber-200 text-[10px] font-black uppercase tracking-wider">
                    In Progress • Custom Requests Open
                  </span>
                </div>
                <h3
                  className="text-lg font-bold text-[#1E100D] dark:text-white mt-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Curated Party Packages Are Coming Soon
                </h3>
                <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 font-light mt-1 leading-relaxed">
                  We are finalizing our customized celebration boxes for birthdays, office gatherings, and festivals. In the meantime, custom bulk inquiries are happily taken directly via WhatsApp!
                </p>
              </div>
            </div>

            <a
              href={SHOP_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-emerald-600 active:scale-97 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 transition-all touch-manipulation"
            >
              <MessageCircle size={16} />
              <span>Inquire on WhatsApp</span>
            </a>
          </motion.div>

          {/* Intro Guidance Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-[#015de4] flex items-center justify-center shrink-0">
                <Gift size={20} />
              </div>
              <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 font-light leading-relaxed max-w-xl">
                Message us on WhatsApp with your event date and number of guests. Our team will guide you on the best combination of dessert bowls, brownie cups, and mini pancakes.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="https://wa.me/919080488727?text=Hi%20Happy%20Beginning,%20I%20would%20like%20to%20inquire%20about%20a%20party%20or%20bulk%20dessert%20order!"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all touch-manipulation"
              >
                <Sparkles size={14} className="text-amber-300" />
                <span>Custom Bulk Inquiry</span>
              </a>
            </div>
          </motion.div>

          {/* 3 Easy Steps Grid */}
          <div id="how-to-order" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="p-6 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-sm space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold text-sm shadow-2xs">
                1
              </div>
              <h3
                className="font-bold text-lg text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Choose Your Format
              </h3>
              <p className="text-xs text-[#3E2F2C] dark:text-slate-400 leading-relaxed font-light">
                Mix and match 500 ml layered bowl cakes, Truffle Delight brownie cups, and boxes of 12 mini pancakes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="p-6 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-sm space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold text-sm shadow-2xs">
                2
              </div>
              <h3
                className="font-bold text-lg text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Select Flavours
              </h3>
              <p className="text-xs text-[#3E2F2C] dark:text-slate-400 leading-relaxed font-light">
                Pick popular crowd-pleasers like Trippy Triple Chocolate, Belgium Chocolate, Nutella, and Lotus Biscoff.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.22 }}
              className="p-6 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-white/80 dark:border-white/10 shadow-sm space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#015de4] flex items-center justify-center font-bold text-sm shadow-2xs">
                3
              </div>
              <h3
                className="font-bold text-lg text-[#1E100D] dark:text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Pickup or Delivery
              </h3>
              <p className="text-xs text-[#3E2F2C] dark:text-slate-400 leading-relaxed font-light">
                We pack every item in sturdy travel-ready containers with Parcel-Safe Chocolate to ensure pure indulgence.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
