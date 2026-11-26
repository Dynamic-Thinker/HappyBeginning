import { SHOP_INFO } from '../data/happyBeginningData'

/**
 * Checks if the current environment is a mobile browser.
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false
  const userAgent = navigator.userAgent || navigator.vendor || (window as unknown as { opera?: string }).opera || ''
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(userAgent)
  const isSmallScreen = window.innerWidth <= 768
  return isMobileUA || (isSmallScreen && ('ontouchstart' in window || navigator.maxTouchPoints > 0))
}

/**
 * Handles "Order Online" button click:
 * - Desktop: directly redirects to Swiggy website URL in a new tab.
 * - Mobile:
 *    1. Checks Swiggy app 1st (if installed, opens it).
 *    2. Else checks Zomato app (if installed, opens it).
 *    3. Else redirects to Swiggy web page.
 */
export function handleOrderOnline(e?: React.MouseEvent | React.TouchEvent) {
  if (e) {
    e.preventDefault()
    e.stopPropagation()
  }

  const swiggyWebUrl = SHOP_INFO.swiggyUrl
  const zomatoWebUrl = SHOP_INFO.zomatoUrl

  // 1. Desktop: Directly redirect to Swiggy in new tab
  if (!isMobileDevice()) {
    window.open(swiggyWebUrl, '_blank', 'noopener,noreferrer')
    return
  }

  // 2. Mobile: App check waterfall
  const isAndroid = /Android/i.test(navigator.userAgent)

  // In Android, S.browser_fallback_url directs to our internal redirect handler if Swiggy is not installed
  const zomatoFallbackUrl = `${window.location.origin}/order-redirect?step=zomato`

  const swiggyAppUri = isAndroid
    ? `intent://www.swiggy.com/restaurants/chennai/mogappair/happy-beggining-1365735/dineout#Intent;scheme=https;package=in.swiggy.android;S.browser_fallback_url=${encodeURIComponent(zomatoFallbackUrl)};end;`
    : 'swiggy://restaurants/chennai/mogappair/happy-beggining-1365735/dineout'

  const zomatoAppUri = isAndroid
    ? `intent://www.zomato.com/chennai/happy-beginning-mogappair#Intent;scheme=https;package=com.application.zomato;S.browser_fallback_url=${encodeURIComponent(swiggyWebUrl)};end;`
    : 'zomato://restaurant'

  let appOpened = false
  const onVisibilityChange = () => {
    if (document.hidden || document.visibilityState === 'hidden') {
      appOpened = true
    }
  }
  const onBlur = () => {
    appOpened = true
  }

  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true })
  window.addEventListener('blur', onBlur, { passive: true })
  window.addEventListener('pagehide', onBlur, { passive: true })

  const cleanup = () => {
    document.removeEventListener('visibilitychange', onVisibilityChange)
    window.removeEventListener('blur', onBlur)
    window.removeEventListener('pagehide', onBlur)
  }

  // Step 1: Attempt Swiggy app
  window.location.href = swiggyAppUri

  // Step 2 & 3: Fallback timer (for iOS and non-intent mobile browsers)
  setTimeout(() => {
    if (appOpened || document.hidden || document.visibilityState === 'hidden') {
      cleanup()
      return
    }

    // Swiggy app not installed/opened -> Check Zomato app
    window.location.href = zomatoAppUri

    setTimeout(() => {
      if (appOpened || document.hidden || document.visibilityState === 'hidden') {
        cleanup()
        return
      }

      // Neither app opened -> Redirect to Swiggy web page
      cleanup()
      window.location.href = swiggyWebUrl
    }, 1200)
  }, 1200)
}
