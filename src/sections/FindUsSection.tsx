import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Navigation, Sparkles, MessageCircle, CreditCard, ShieldCheck, Wifi, Car, ExternalLink } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function FindUsSection({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="locations" className={`${hideHeader ? 'py-4 sm:py-6' : 'py-20'} relative scroll-mt-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Optional Header (Hidden on dedicated Find Us page to prevent duplicate headings) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-blue-200/60 dark:border-blue-900/40 text-[11px] font-bold tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6] shadow-xs mb-3">
              <Sparkles size={13} className="text-[#F59E0B]" />
              <span>Visit Us in Chennai</span>
            </div>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#1E100D] dark:text-white tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit Happy Beginning in Mogappair East
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3E2F2C] dark:text-slate-300 font-light leading-relaxed">
              Happy Beginning is at Block 10, Pari Salai, Mogappair East, Chennai 600037, near the 7H bus depot and opposite A2B. We serve dessert lovers across Mogappair, Nolambur, Padi, and Anna Nagar.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: Store Details & Sleek Action Pills (5 Cols on Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-4"
          >
            {/* Live Store Status & Landmark Pill */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                    Open Daily • 2:00 PM – 11:00 PM
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#604E4B] dark:text-slate-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200/50 dark:border-amber-900/40 px-2.5 py-0.5 rounded-full">
                  Fresh Batches Live
                </span>
              </div>

              <div className="flex items-start gap-3.5 pt-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-[#015de4] dark:text-[#3b82f6] flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#1E100D] dark:text-white mb-0.5">
                    Mogappair East Counter
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3E2F2C] dark:text-slate-300 font-medium leading-relaxed">
                    {SHOP_INFO.address}
                  </p>
                  <p className="text-xs text-[#015de4] dark:text-[#3b82f6] font-bold mt-1">
                    📍 {SHOP_INFO.landmark}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours & Contact Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Hours Card */}
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Clock size={15} />
                  </div>
                  <span className="text-xs font-bold text-[#1E100D] dark:text-white">Store Hours</span>
                </div>
                <p className="text-xs text-[#3E2F2C] dark:text-slate-300 font-medium">
                  Mon – Sun: <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">2 PM – 11 PM</span>
                </p>
                <p className="text-[11px] text-[#604E4B] dark:text-slate-400 mt-0.5">Dine-in counter &amp; Takeaway</p>
              </div>

              {/* Contact Card */}
              <div className="p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Phone size={15} />
                  </div>
                  <span className="text-xs font-bold text-[#1E100D] dark:text-white">Phone Support</span>
                </div>
                <a
                  href={`tel:${SHOP_INFO.phoneCall}`}
                  className="text-xs font-bold text-[#015de4] hover:underline block truncate"
                >
                  {SHOP_INFO.phonePrimary}
                </a>
                <p className="text-[11px] text-[#604E4B] dark:text-slate-400 mt-0.5">Direct Counter Helpline</p>
              </div>
            </div>

            {/* Store Amenities Grid */}
            <div className="p-3.5 rounded-2xl bg-white/75 dark:bg-neutral-900/75 backdrop-blur-md border border-white/70 dark:border-white/10">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#604E4B] dark:text-slate-400 mb-2 px-1">
                Store Amenities &amp; Services
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold text-[#1E100D] dark:text-slate-200">
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <Car size={13} className="text-[#015de4] dark:text-[#3b82f6] shrink-0" />
                  <span className="truncate">Parking</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <Wifi size={13} className="text-[#015de4] dark:text-[#3b82f6] shrink-0" />
                  <span className="truncate">Free Wi-Fi</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                  <span className="truncate">Hygiene 100%</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <CreditCard size={13} className="text-[#015de4] dark:text-[#3b82f6] shrink-0" />
                  <span className="truncate">UPI &amp; Cards</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <span className="text-xs">🥡</span>
                  <span className="truncate">Parcel-Safe</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/90 dark:bg-neutral-800/80 px-2.5 py-1.5 rounded-xl border border-blue-100/50 dark:border-neutral-700/60 shadow-2xs">
                  <span className="text-xs">🌱</span>
                  <span className="truncate">Eggless Opt.</span>
                </span>
              </div>
            </div>

            {/* Sleek Touch Action Pills (Un-bloated for mobile, active feedback, touch-action: manipulation) */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-4 rounded-2xl bg-[#015de4] hover:bg-blue-700 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 transition-all touch-manipulation"
              >
                <Navigation size={16} />
                <span>Get Directions</span>
              </a>

              <a
                href={SHOP_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-4 rounded-2xl bg-[#25D366] hover:bg-emerald-600 active:scale-97 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/20 transition-all touch-manipulation"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Embedded Google Map & Visual Card (7 Cols on Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/80 dark:border-white/10 shadow-xl bg-white dark:bg-neutral-900 flex flex-col min-h-[380px] sm:min-h-[460px]"
          >
            {/* Map Frame with exact Google Maps embed from user */}
            <div className="relative w-full flex-1 min-h-[320px] sm:min-h-[400px]">
              <iframe
                title="Happy Beginning Mogappair East Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2922223862456!2d80.1830793211487!3d13.08065725134845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263cb41b69a0b%3A0x60595b66705d66da!2sHappy%20Beginning!5e0!3m2!1sen!2sin!4v1795459890533!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full min-h-[320px] sm:min-h-[400px]"
              />

              {/* Map Floating Route Badge */}
              <div className="absolute top-3 left-3 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-slate-100 dark:border-neutral-800 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-[#015de4] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  HB
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E100D] dark:text-white">
                    Happy Beginning Mogappair
                  </div>
                  <div className="text-[10px] text-[#604E4B] dark:text-slate-400">
                    Opp. A2B • Pari Salai
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar inside Map Column */}
            <div className="p-3.5 sm:p-4 bg-slate-50/90 dark:bg-neutral-900/90 border-t border-slate-200/80 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-[#3E2F2C] dark:text-slate-300">
              <div>
                <span className="font-bold text-[#1E100D] dark:text-white">Takeaway Tip:</span> Ask for <span className="font-bold text-[#015de4] dark:text-[#3b82f6]">Parcel-Safe Chocolate</span> for the best taste on the go.
              </div>
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#015de4] dark:text-[#3b82f6] font-bold hover:underline shrink-0"
              >
                <span>Open in Maps App</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
