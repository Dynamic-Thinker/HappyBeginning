import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StructuredData from './components/StructuredData'
import ScrollToTop from './components/ScrollToTop'
import StickyMobileOrderBar from './components/StickyMobileOrderBar'
import MascotWidget from './components/Mascot'

// Pages
import HomePage from './pages/HomePage'
import MenuIndexPage from './pages/MenuIndexPage'
import BowlCakesPage from './pages/BowlCakesPage'
import TruffleDelightPage from './pages/TruffleDelightPage'
import WafflesPage from './pages/WafflesPage'
import ChocoLabanPage from './pages/ChocoLabanPage'
import StickWafflesPancakesPage from './pages/StickWafflesPancakesPage'
import AboutPage from './pages/AboutPage'
import FindUsPage from './pages/FindUsPage'
import OrderOnlinePage from './pages/OrderOnlinePage'
import FAQPage from './pages/FAQPage'
import PartyOrdersPage from './pages/PartyOrdersPage'

export default function App() {
  const { theme } = useTheme()
  const scrollY = useLenis()

  return (
    <BrowserRouter>
      <div
        data-theme={theme}
        className="min-h-screen relative selection:bg-[#015de4] selection:text-white"
        style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}
      >
        {/* Scroll To Top on route transition */}
        <ScrollToTop />

        {/* Schema.org Structured Data */}
        <StructuredData />

        {/* Navbar Header with Multi-Page Navigation */}
        <Navbar scrollY={scrollY} />

        {/* Page Content Routes matching 2. Site Map */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuIndexPage />} />
            <Route path="/menu/" element={<MenuIndexPage />} />
            <Route path="/menu/bowl-cakes" element={<BowlCakesPage />} />
            <Route path="/menu/bowl-cakes/" element={<BowlCakesPage />} />
            <Route path="/menu/truffle-delight-brownie-cups" element={<TruffleDelightPage />} />
            <Route path="/menu/truffle-delight-brownie-cups/" element={<TruffleDelightPage />} />
            <Route path="/menu/waffles" element={<WafflesPage />} />
            <Route path="/menu/waffles/" element={<WafflesPage />} />
            <Route path="/menu/choco-laban" element={<ChocoLabanPage />} />
            <Route path="/menu/choco-laban/" element={<ChocoLabanPage />} />
            <Route path="/menu/stick-waffles-mini-pancakes" element={<StickWafflesPancakesPage />} />
            <Route path="/menu/stick-waffles-mini-pancakes/" element={<StickWafflesPancakesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/locations/mogappair-east" element={<FindUsPage />} />
            <Route path="/locations/mogappair-east/" element={<FindUsPage />} />
            <Route path="/order-online" element={<OrderOnlinePage />} />
            <Route path="/order-online/" element={<OrderOnlinePage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/faq/" element={<FAQPage />} />
            <Route path="/party-orders" element={<PartyOrdersPage />} />
            <Route path="/party-orders/" element={<PartyOrdersPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        {/* Footer with Site Map Links */}
        <Footer />

        {/* Sticky Mobile Order Bar */}
        <StickyMobileOrderBar />

        {/* Interactive Mascot */}
        <MascotWidget />
      </div>
    </BrowserRouter>
  )
}
