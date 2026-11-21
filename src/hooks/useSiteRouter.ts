import { useState, useEffect, useCallback } from 'react'

export interface RouteMeta {
  path: string
  title: string
  description: string
  targetSectionId?: string
  categoryFilter?: string
  isModal?: boolean
}

export const SITE_ROUTES: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Happy Beginning | Bowl Cakes & Waffles in Mogappair East',
    description: 'Layered bowl cakes, loaded waffles, brownie cups and laban desserts in Mogappair East, Chennai. Open 2 PM to 11 PM. Take away or order online.',
    targetSectionId: 'hero',
  },
  '/menu/': {
    path: '/menu/',
    title: 'Menu | Bowl Cakes, Waffles, Laban & Dessert Cups | Happy Beginning',
    description: 'See the Happy Beginning menu in Mogappair East: bowl cakes, Truffle Delight cups, waffles, Choco Laban, mini pancakes, shakes and mojitos.',
    targetSectionId: 'menu',
    categoryFilter: 'all',
  },
  '/menu/bowl-cakes/': {
    path: '/menu/bowl-cakes/',
    title: 'Bowl Cakes in Chennai | Happy Beginning, Mogappair East',
    description: 'Layered bowl cakes in Mogappair East, Chennai: Belgium, Trippy Triple Chocolate, KitKat Burst, Nutella and more. Take away or order online.',
    targetSectionId: 'menu',
    categoryFilter: 'bowl-cakes',
  },
  '/menu/truffle-delight-brownie-cups/': {
    path: '/menu/truffle-delight-brownie-cups/',
    title: 'Brownie Dessert Cups in Mogappair | Truffle Delight | Happy Beginning',
    description: 'Rich Truffle Delight brownie dessert cups in Mogappair East, Chennai. Triple Choco, Nutella, Biscoff and more. Take away or order online.',
    targetSectionId: 'menu',
    categoryFilter: 'truffle-delight',
  },
  '/menu/waffles/': {
    path: '/menu/waffles/',
    title: 'Waffles in Mogappair East | Chocolate Waffles | Happy Beginning',
    description: 'Chocolate-loaded waffles in Mogappair East, Chennai. Belgian chocolate, Nutella, Biscoff, pistachio and more. Take away or order online.',
    targetSectionId: 'menu',
    categoryFilter: 'waffles',
  },
  '/menu/choco-laban/': {
    path: '/menu/choco-laban/',
    title: 'Laban Dessert in Chennai | Choco Laban Bowls | Happy Beginning',
    description: 'Try Choco Laban bowls in Mogappair East, Chennai: cake, cream, chocolate and kunafa layered together. Triple Addiction Laban and Pista Nutella Dream.',
    targetSectionId: 'menu',
    categoryFilter: 'choco-laban',
  },
  '/menu/stick-waffles-mini-pancakes/': {
    path: '/menu/stick-waffles-mini-pancakes/',
    title: 'Stick Waffles & Mini Pancakes in Mogappair | Happy Beginning',
    description: 'Stick waffles from ₹49 and mini pancakes from ₹99 at Happy Beginning, Mogappair East, Chennai. Easy to share and easy to carry.',
    targetSectionId: 'menu',
    categoryFilter: 'stick-waffles',
  },
  '/about/': {
    path: '/about/',
    title: 'About Happy Beginning | Chennai Dessert Brand | Mogappair East',
    description: 'Meet Ambika and Hari Haran, founders of Happy Beginning, a Chennai dessert brand making affordable, quality bowl cakes and waffles in Mogappair East.',
    targetSectionId: 'about',
  },
  '/locations/mogappair-east/': {
    path: '/locations/mogappair-east/',
    title: 'Find Us | Happy Beginning, Pari Salai, Mogappair East, Chennai',
    description: 'Visit Happy Beginning at Block 10, Pari Salai, Mogappair East, Chennai 600037, near the 7H bus depot and opposite A2B. Open 2 PM to 11 PM.',
    targetSectionId: 'locations',
  },
  '/order-online/': {
    path: '/order-online/',
    title: 'Order Happy Beginning Desserts Online | Zomato & Swiggy | Mogappair',
    description: 'Order bowl cakes, waffles and laban bowls from Happy Beginning, Mogappair East, on Zomato or Swiggy, or take away from the shop.',
    targetSectionId: 'hero',
  },
  '/faq/': {
    path: '/faq/',
    title: 'Frequently Asked Questions | Happy Beginning Mogappair East',
    description: 'Find answers about Happy Beginning bowl cakes, Choco Laban, waffles, opening hours, takeaway, allergens and party orders in Mogappair East.',
    targetSectionId: 'faq',
  },
  '/party-orders/': {
    path: '/party-orders/',
    title: 'Party & Bulk Orders | Happy Beginning Mogappair East',
    description: 'Celebration boxes, birthday party desserts, and bulk orders of bowl cakes and mini pancakes at Happy Beginning Mogappair East.',
    isModal: true,
  },
}

export function useSiteRouter() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [partyModalOpen, setPartyModalOpen] = useState(false)

  const normalizePath = (p: string) => {
    let cleaned = p.toLowerCase()
    if (!cleaned.startsWith('/')) cleaned = '/' + cleaned
    if (!cleaned.endsWith('/')) cleaned = cleaned + '/'
    return cleaned
  }

  const navigate = useCallback((targetUrl: string) => {
    const norm = normalizePath(targetUrl)
    const route = SITE_ROUTES[norm] || SITE_ROUTES['/']

    window.history.pushState(null, '', route.path)
    setCurrentPath(route.path)

    // Update document title and meta description
    document.title = route.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', route.description)

    if (route.isModal) {
      setPartyModalOpen(true)
      return
    }

    if (route.targetSectionId) {
      const el = document.getElementById(route.targetSectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  useEffect(() => {
    // Handle initial route on page load
    const norm = normalizePath(window.location.pathname)
    const route = SITE_ROUTES[norm]
    if (route) {
      document.title = route.title
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) metaDesc.setAttribute('content', route.description)

      if (route.isModal) {
        setPartyModalOpen(true)
      } else if (route.targetSectionId && route.targetSectionId !== 'hero') {
        setTimeout(() => {
          document.getElementById(route.targetSectionId!)?.scrollIntoView({ behavior: 'smooth' })
        }, 300)
      }
    }

    const handlePopState = () => {
      const newNorm = normalizePath(window.location.pathname)
      setCurrentPath(newNorm)
      const popRoute = SITE_ROUTES[newNorm] || SITE_ROUTES['/']
      document.title = popRoute.title
      if (popRoute.isModal) {
        setPartyModalOpen(true)
      } else {
        setPartyModalOpen(false)
        if (popRoute.targetSectionId) {
          document.getElementById(popRoute.targetSectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return {
    currentPath,
    navigate,
    partyModalOpen,
    setPartyModalOpen,
  }
}
