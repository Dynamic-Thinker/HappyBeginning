import { Link } from 'react-router-dom'
import { Instagram, Phone, ArrowUp, ShoppingBag, Sparkles } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="site-footer"
      className="relative text-white overflow-hidden bg-[#015de4] dark:bg-[#050b18] border-t border-white/10 dark:border-neutral-800 transition-colors"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          
          {/* Col 1 & 2: Brand with Frosted Glass Badge */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 shadow-lg max-w-fit">
              <img
                src="/assets/logo/logo.svg"
                alt="Happy Beginning Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/logo.svg'
                }}
              />
              <div className="flex flex-col justify-center">
                <img
                  src="/assets/logo/brand_name.svg"
                  alt="Happy Beginning"
                  className="h-8 sm:h-9 w-auto object-contain brightness-0 invert drop-shadow"
                />
                <span className="text-xs uppercase tracking-widest text-blue-100 font-semibold block mt-1">
                  {SHOP_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-white/80 text-sm leading-relaxed max-w-sm font-light">
              Chennai’s destination for layered bowl cakes, viral Choco Laban, decadent brownie cups, and chocolate-loaded waffles. Crafted with love and dedication in Mogappair East.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SHOP_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-[#E23744] hover:text-white flex items-center justify-center transition-all duration-200 font-bold text-xs"
                aria-label="Zomato"
              >
                Z
              </a>

              <a
                href={SHOP_INFO.districtUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-[#1C1C24] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="District"
              >
                <Sparkles size={16} className="text-amber-300" />
              </a>

              <a
                href={`tel:${SHOP_INFO.phoneCall}`}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Col 3: Menu Pages */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
              Menu Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/menu/" className="hover:text-white hover:underline transition-colors">
                  All Menu Index
                </Link>
              </li>
              <li>
                <Link to="/menu/bowl-cakes/" className="hover:text-white hover:underline transition-colors">
                  Bowl Cakes (11 flavours)
                </Link>
              </li>
              <li>
                <Link to="/menu/choco-laban/" className="hover:text-white hover:underline transition-colors">
                  Choco Laban Bowls
                </Link>
              </li>
              <li>
                <Link to="/menu/truffle-delight-brownie-cups/" className="hover:text-white hover:underline transition-colors">
                  Truffle Brownie Cups
                </Link>
              </li>
              <li>
                <Link to="/menu/waffles/" className="hover:text-white hover:underline transition-colors">
                  14 Waffle Flavours
                </Link>
              </li>
              <li>
                <Link to="/menu/stick-waffles-mini-pancakes/" className="hover:text-white hover:underline transition-colors">
                  Stick Waffles &amp; Pancakes
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/about/" className="hover:text-white hover:underline transition-colors">
                  About Our Founders
                </Link>
              </li>
              <li>
                <Link to="/locations/mogappair-east/" className="hover:text-white hover:underline transition-colors">
                  Find Us (Map &amp; Hours)
                </Link>
              </li>
              <li>
                <Link to="/order-online/" className="hover:text-white hover:underline transition-colors">
                  Order Online Delivery
                </Link>
              </li>
              <li>
                <Link to="/faq/" className="hover:text-white hover:underline transition-colors">
                  FAQs &amp; Takeaway Info
                </Link>
              </li>
              <li>
                <Link to="/party-orders/" className="hover:text-white hover:underline transition-colors">
                  Party &amp; Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Location & Timings */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
              Store Hours
            </h4>
            <p className="text-sm text-white/90 font-medium">
              Daily: <span className="font-bold text-white">2:00 PM – 11:00 PM</span>
            </p>
            <p className="text-xs text-white/75 leading-relaxed pt-1">
              Block 10, Pari Salai, Mogappair East, Chennai 600037
            </p>
            <p className="text-xs text-blue-200 font-medium">
              Near 7H depot, opposite A2B
            </p>
            <div className="pt-2">
              <Link
                to="/order-online/"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white text-[#015de4] text-xs font-bold shadow-sm hover:bg-blue-50 active:scale-98 transition-all min-h-[44px]"
              >
                <ShoppingBag size={14} />
                <span>Order on Zomato / District</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Developer Credits & Centered Back-to-Top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5 relative">
          {/* 1. Left on desktop, Top on mobile: Copyright */}
          <p className="order-1 text-sm sm:text-base font-semibold text-white/90 text-center md:text-left">
            © {new Date().getFullYear()} Happy Beginning. All Rights Reserved
          </p>

          {/* 2. Horizontal Center on desktop, Bottom on mobile: Back to top */}
          <div className="order-3 md:order-2 md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white/95 hover:text-white flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold backdrop-blur-sm border border-white/15 transition-all cursor-pointer active:scale-95 shadow-sm"
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>

          {/* 3. Right on desktop (with mascot clearance), Middle on mobile (above Back to top): Developer Credits */}
          <div className="order-2 md:order-3 text-center md:text-right md:mr-36 lg:mr-44">
            <a
              href="https://www.ausdauergroups.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-semibold text-blue-100 hover:text-white underline underline-offset-4 decoration-blue-300/60 hover:decoration-white transition-all inline-flex items-center min-h-[44px] py-1"
            >
              Developed By Ausdauer Groups
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
