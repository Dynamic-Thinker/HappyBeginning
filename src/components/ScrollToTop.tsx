import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../hooks/useLenis'

function getHashTarget(hash: string): HTMLElement | null {
  if (!hash || hash === '#') return null

  let targetId = hash.slice(1)
  try {
    targetId = decodeURIComponent(targetId)
  } catch {
    // Keep the original fragment if it contains malformed percent encoding.
  }

  return document.getElementById(targetId)
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPathnameRef = useRef(pathname)

  useEffect(() => {
    const pathChanged = prevPathnameRef.current !== pathname
    prevPathnameRef.current = pathname

    // Hash navigation takes precedence over the route-top behaviour.
    if (hash) {
      let attempts = 0
      let retryTimer = 0

      const scrollToTarget = () => {
        const target = getHashTarget(hash)
        if (target) {
          const lenis = getLenis()
          if (lenis) {
            lenis.scrollTo(target, { offset: 0, duration: 1.0 })
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          return true
        }
        return false
      }

      if (!scrollToTarget()) {
        const retry = () => {
          attempts += 1
          if (scrollToTarget() || attempts >= 5) return
          retryTimer = window.setTimeout(retry, 120)
        }
        retryTimer = window.setTimeout(retry, 80)
      }

      return () => window.clearTimeout(retryTimer)
    }

    if (pathChanged) {
      const lenis = getLenis()
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }
    }
  }, [pathname, hash])

  // Support hash changes initiated outside React Router (e.g. location.hash).
  useEffect(() => {
    const handleHashChange = () => {
      const target = getHashTarget(window.location.hash)
      if (!target) return

      const lenis = getLenis()
      if (lenis) {
        lenis.scrollTo(target, { offset: 0, duration: 1.0 })
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return null
}
