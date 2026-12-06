import { Link } from 'react-router-dom'
import { Instagram, Phone, ArrowUp, ShoppingBag, MapPin, MessageCircle } from 'lucide-react'
import { SHOP_INFO } from '../data/happyBeginningData'
import { handleOrderOnline } from '../utils/orderRedirect'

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pb-12">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-8 sm:pb-10 border-b border-white/15">
          
          {/* Col 1 & 2: Brand with Refined Frosted Glass Badge & Custom Footer Logo */}
          <div className="lg:col-span-2 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-3.5 sm:gap-4 p-2.5 sm:p-3 rounded-2xl bg-white/12 dark:bg-white/8 backdrop-blur-md border border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.2)] max-w-fit">
              <img
                src="/assets/logo_footer.svg"
                alt="Happy Beginning Logo"
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow shrink-0 rounded-full scale-[1.2]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/logo_footer.png'
                }}
              />
              <div className="flex flex-col justify-center items-start text-left pr-2">
                <img src="/assets/logo/brand_name.svg" alt="Happy Beginning" className="h-8 sm:h-9 w-auto object-contain brightness-0 invert drop-shadow" />
                <span className="text-[10px] sm:text-[10.5px] font-bold tracking-wider text-blue-100/90 block mt-0.5 uppercase whitespace-nowrap">
                  {SHOP_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-white/80 text-sm leading-relaxed max-w-sm font-light">
              Chennai’s destination for layered bowl cakes, viral Choco Laban, decadent brownie cups, and chocolate-loaded waffles. Crafted with love and dedication in Mogappair East.
            </p>

            {/* Social media icons: Centered on mobile, Left-aligned on desktop */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={`tel:${SHOP_INFO.phoneCall}`}
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white hover:text-[#015de4] flex items-center justify-center transition-all duration-200"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>

              <a
                href={SHOP_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>

              <a
                href={SHOP_INFO.zomatoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-[#E23744] hover:text-white flex items-center justify-center transition-all duration-200 font-bold text-xs"
                aria-label="Zomato"
              >
                <ShoppingBag size={16} />
              </a>

              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-[#EA4335] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="Swiggy"
              >
                <MapPin size={16} />
              </a>

              <a
                href={SHOP_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Col 3: Menu Pages */}
          <div className="text-left">
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
              Menu Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/menu/" className="hover:text-white hover:underline transition-colors">
                  All Categories
                </Link>
              </li>
              <li>
                <Link to="/menu/choco-laban/" className="hover:text-white hover:underline transition-colors">
                  Choco Laban Bowls
                </Link>
              </li>
              <li>
                <Link to="/menu/bowl-cakes/" className="hover:text-white hover:underline transition-colors">
                  Layered Bowl Cakes
                </Link>
              </li>
              <li>
                <Link to="/menu/truffle-delight-brownie-cups/" className="hover:text-white hover:underline transition-colors">
                  Truffle Brownie Cups
                </Link>
              </li>
              <li>
                <Link to="/menu/stick-waffles-mini-pancakes/" className="hover:text-white hover:underline transition-colors">
                  Stick Waffles &amp; Pancakes
                </Link>
              </li>
              <li>
                <Link to="/menu/waffles/" className="hover:text-white hover:underline transition-colors">
                  Chocolate Loaded Waffles
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="text-left">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/faq/" className="hover:text-white hover:underline transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-white hover:underline transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/locations/mogappair-east/" className="hover:text-white hover:underline transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/order-online/" className="hover:text-white hover:underline transition-colors">
                  Order Online
                </Link>
              </li>
              <li>
                <Link to="/party-orders/" className="hover:text-white hover:underline transition-colors">
                  Party &amp; Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Location, Timings & Back to Top Button */}
          <div className="space-y-3 flex flex-col justify-between text-left">
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200 mb-4">
                Outlet Timing
              </h4>
              <p className="text-sm text-white/90 font-medium">
                Daily: <span className="font-bold text-white">2:00 PM – 11:00 PM</span>
              </p>
              <p className="text-xs text-white/75 leading-relaxed pt-1">
                Block 10, Pari Salai, Mogappair East,<br />(Near 7H depot, Opposite A2B),<br />Chennai - 600037.
              </p>
              <div className="pt-2">
                <a
                  href="/order-online/"
                  onClick={handleOrderOnline}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white text-[#015de4] text-xs font-bold shadow-sm hover:bg-blue-50 active:scale-98 transition-all min-h-[44px]"
                >
                  <ShoppingBag size={14} />
                  <span>Order Online</span>
                </a>
              </div>
            </div>

            {/* Back to Top Button ABOVE Horizontal Divider:
                - Desktop: Right-aligned directly beneath the Store Hours column
                - Mobile: Centered beneath the Order Online button */}
            <div className="pt-4 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white/95 hover:text-white flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold backdrop-blur-sm border border-white/15 transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                <span>Back to top</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar below divider */}
        <div className="pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs">
          {/* Copyright Text: Aligned left on desktop, Centered on mobile */}
          <p className="text-sm sm:text-base font-semibold text-white/90 text-center md:text-left">
            © {new Date().getFullYear()} Happy Beginning. All Rights Reserved
          </p>

          {/* Developer Credit: Aligned right on desktop (with mascot clearance), Underneath & Centered on mobile */}
          <div className="flex items-center justify-center md:justify-end gap-2">
            <img
              src="/assets/logo/ausdauerLogo.webp"
              alt="Ausdauer Groups Logo"
              className="w-8 h-8 object-contain drop-shadow shrink-0 rounded-full"
            />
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
