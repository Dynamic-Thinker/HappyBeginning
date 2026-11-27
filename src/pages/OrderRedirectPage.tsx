import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SHOP_INFO } from '../data/happyBeginningData'

export default function OrderRedirectPage() {
  const [searchParams] = useSearchParams()
  const step = searchParams.get('step')

  useEffect(() => {
    document.title = 'Redirecting to Order | Happy Beginning'
    const swiggyWebUrl = SHOP_INFO.swiggyUrl

    if (step === 'zomato') {
      const isAndroid = /Android/i.test(navigator.userAgent)
      const zomatoAppUri = isAndroid
        ? `intent://www.zomato.com/chennai/happy-beginning-mogappair#Intent;scheme=https;package=com.application.zomato;S.browser_fallback_url=${encodeURIComponent(swiggyWebUrl)};end;`
        : 'zomato://restaurant'

      let opened = false
      const onHidden = () => {
        if (document.hidden) opened = true
      }
      document.addEventListener('visibilitychange', onHidden)

      // Try Zomato app
      window.location.href = zomatoAppUri

      const timer = setTimeout(() => {
        if (!opened && !document.hidden) {
          window.location.href = swiggyWebUrl
        }
      }, 1400)

      return () => {
        clearTimeout(timer)
        document.removeEventListener('visibilitychange', onHidden)
      }
    } else {
      // Default fallback
      window.location.replace(swiggyWebUrl)
    }
  }, [step])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FFFDF9] dark:bg-[#070d1e] text-center">
      <div className="w-12 h-12 rounded-full border-4 border-[#015de4] border-t-transparent animate-spin mb-4" />
      <h1 className="text-xl font-bold text-[#1E100D] dark:text-white mb-2">
        Connecting to Delivery Partner...
      </h1>
      <p className="text-sm text-neutral-600 dark:text-slate-300 max-w-sm mb-6">
        Opening your food delivery app. If you are not redirected automatically, tap the button below.
      </p>
      <a
        href={SHOP_INFO.swiggyUrl}
        className="px-6 py-3 rounded-2xl bg-[#FC8019] text-white font-bold text-sm shadow-md"
      >
        Continue to Swiggy
      </a>
    </div>
  )
}
