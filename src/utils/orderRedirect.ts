import { SHOP_INFO } from '../data/happyBeginningData'

/**
 * Handles "Order Online" button click:
 *
 * Desktop: Opens Zomato website in a new tab.
 * Android: Attempts to open Zomato app.
 *          If unavailable, falls back to Zomato website.
 * iOS: Opens Zomato universal link.
 */
export function handleOrderOnline(e?: React.MouseEvent | React.TouchEvent) {
  if (e) {
    e.preventDefault()
    e.stopPropagation()
  }

  const zomatoWebUrl = SHOP_INFO.zomatoUrl

  const userAgent = navigator.userAgent || navigator.vendor || ''

  const isAndroid = /Android/i.test(userAgent)

  const isIOS =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  // 1. DESKTOP: Open Zomato in a new tab
  if (!isAndroid && !isIOS) {
    window.open(zomatoWebUrl, '_blank', 'noopener,noreferrer')
    return
  }

  // 2. ANDROID: Attempt to launch Zomato app
  if (isAndroid) {
    const zomatoUrl = new URL(zomatoWebUrl)

    const zomatoIntentUrl =
      `intent://${zomatoUrl.host}${zomatoUrl.pathname}${zomatoUrl.search}` +
      `#Intent;scheme=https;package=com.application.zomato;` +
      `S.browser_fallback_url=${encodeURIComponent(zomatoWebUrl)};end;`

    window.location.href = zomatoIntentUrl
    return
  }

  // 3. iOS: Open Zomato universal link
  window.location.href = zomatoWebUrl
}
