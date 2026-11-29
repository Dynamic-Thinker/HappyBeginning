import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StructuredData from './components/StructuredData'
import ScrollToTop from './components/ScrollToTop'
import MascotWidget from './components/Mascot'
import PageLoader from './components/PageLoader'
import RouteTransitionLoader from './components/RouteTransitionLoader'
import ErrorBoundary from './components/ErrorBoundary'
import { useLenis } from './hooks/useLenis'

// Route-level code-splitting
const HomePage = lazy(() => import('./pages/HomePage'))
const MenuIndexPage = lazy(() => import('./pages/MenuIndexPage'))
const BowlCakesPage = lazy(() => import('./pages/BowlCakesPage'))
const TruffleDelightPage = lazy(() => import('./pages/TruffleDelightPage'))
const WafflesPage = lazy(() => import('./pages/WafflesPage'))
const ChocoLabanPage = lazy(() => import('./pages/ChocoLabanPage'))
const StickWafflesPancakesPage = lazy(() => import('./pages/StickWafflesPancakesPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const FindUsPage = lazy(() => import('./pages/FindUsPage'))
const OrderOnlinePage = lazy(() => import('./pages/OrderOnlinePage'))
const FAQPage = lazy(() => import('./pages/FAQPage'))
const PartyOrdersPage = lazy(() => import('./pages/PartyOrdersPage'))
const OrderRedirectPage = lazy(() => import('./pages/OrderRedirectPage'))

/**
 * Enables Lenis globally except on the full-page /menu slider.
 * Product category routes such as /menu/waffles still use Lenis.
 */
function SmoothScrollController() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  useLenis(normalizedPath !== '/menu')
  return null
}

export default function App() {
  const { theme } = useTheme()

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div
          data-theme={theme}
          className="min-h-screen relative selection:bg-[#015de4] selection:text-white"
          style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}
        >
          {/* Smooth scrolling on every route except the full-page /menu slider */}
          <SmoothScrollController />

          {/* Route Transition Wireframe Loader for all internal navigation */}
          <RouteTransitionLoader />

          {/* Scroll To Top on route transition */}
          <ScrollToTop />

          {/* Schema.org Structured Data */}
          <StructuredData />

          {/* Navbar Header with Multi-Page Navigation */}
          <Navbar />

          {/* Page Content Routes */}
          <main className="relative">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuIndexPage />} />
                <Route path="/menu/bowl-cakes" element={<BowlCakesPage />} />
                <Route path="/menu/truffle-delight-brownie-cups" element={<TruffleDelightPage />} />
                <Route path="/menu/truffle-delight" element={<TruffleDelightPage />} />
                <Route path="/menu/waffles" element={<WafflesPage />} />
                <Route path="/menu/choco-laban" element={<ChocoLabanPage />} />
                <Route path="/menu/stick-waffles-mini-pancakes" element={<StickWafflesPancakesPage />} />
                <Route path="/menu/stick-waffles-pancakes" element={<StickWafflesPancakesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/locations/mogappair-east" element={<FindUsPage />} />
                <Route path="/locations/mogappair-east/" element={<FindUsPage />} />
                <Route path="/find-us" element={<FindUsPage />} />
                <Route path="/order-online" element={<OrderOnlinePage />} />
                <Route path="/order-redirect" element={<OrderRedirectPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/party-orders" element={<PartyOrdersPage />} />
                {/* Fallback to Home */}
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>

          {/* Footer with Site Map Links */}
          <Footer />

          {/* Interactive Mascot */}
          <MascotWidget />
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
