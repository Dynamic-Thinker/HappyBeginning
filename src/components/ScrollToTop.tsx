import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPathnameRef = useRef(pathname)

  useEffect(() => {
    // If a hash is provided, scroll smoothly to the target section
    if (hash) {
      const targetId = decodeURIComponent(hash.replace(/^#/, ''))

      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return true
        }
        return false
      }

      // Try immediately
      if (!scrollToTarget()) {
        // Retry after short delays in case page content or lazy-loaded components are mounting
        const timer1 = window.setTimeout(scrollToTarget, 80)
        const timer2 = window.setTimeout(scrollToTarget, 220)
        const timer3 = window.setTimeout(scrollToTarget, 480)
        return () => {
          window.clearTimeout(timer1)
          window.clearTimeout(timer2)
          window.clearTimeout(timer3)
        }
      }
      return
    }

    // Only scroll to top if pathname actually changed and there is no hash
    if (prevPathnameRef.current !== pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      prevPathnameRef.current = pathname
    }
  }, [pathname, hash])

  // Also listen for raw window hash changes (e.g. from chatbot link or location.hash update)
  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash
      if (currentHash) {
        const targetId = decodeURIComponent(currentHash.replace(/^#/, ''))
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return null
}
