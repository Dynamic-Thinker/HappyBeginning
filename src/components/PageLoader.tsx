import PageWireframe from './PageWireframe'

export default function PageLoader() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden select-none">
      {/* Floating Center Brand Loader Badge */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center justify-center px-6 py-5 rounded-3xl bg-white/95 dark:bg-neutral-900/95 border border-blue-200/80 dark:border-neutral-700 shadow-2xl backdrop-blur-md text-center max-w-[280px]">
        <div className="relative w-14 h-14 mb-3 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-3 border-blue-100 dark:border-neutral-800" />
          <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-[#015de4] dark:border-t-[#3b82f6] animate-spin" />
          <img
            src="/assets/logo/logo.svg"
            alt="Happy Beginning"
            className="w-8 h-8 object-contain drop-shadow"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = '/logo.svg'
            }}
          />
        </div>
        <p
          className="text-xs font-black tracking-wider uppercase text-[#015de4] dark:text-[#3b82f6]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Happy Beginning
        </p>
        <p className="text-[11px] font-medium text-[#604E4B] dark:text-slate-300 mt-1">
          Loading sweet beginnings...
        </p>
      </div>

      {/* Full-Page Architectural Wireframe Skeleton */}
      <PageWireframe />
    </div>
  )
}
