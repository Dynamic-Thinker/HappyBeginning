import { Skeleton } from './Skeleton'

/**
 * PageWireframe renders a full-page architectural wireframe skeleton
 * matching the layout of the website.
 * Used for route transitions and page loading states across the whole website.
 */
export default function PageWireframe() {
  return (
    <div className="w-full min-h-screen bg-[#FFFDF9] dark:bg-[#070d1e] text-slate-800 dark:text-slate-200 select-none overflow-hidden">
      {/* 1. Header Navigation Wireframe */}
      <header className="w-full h-18 sm:h-20 border-b border-blue-100/60 dark:border-neutral-800/80 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="space-y-1.5 hidden xs:block">
            <Skeleton className="w-28 h-3.5 rounded-md" />
            <Skeleton className="w-16 h-2.5 rounded-md" />
          </div>
        </div>

        {/* Center Nav Links Wireframe */}
        <div className="hidden md:flex items-center gap-6">
          <Skeleton className="w-16 h-3 rounded-full" />
          <Skeleton className="w-14 h-3 rounded-full" />
          <Skeleton className="w-20 h-3 rounded-full" />
          <Skeleton className="w-16 h-3 rounded-full" />
        </div>

        {/* Right Action Wireframe */}
        <div className="flex items-center gap-3">
          <Skeleton className="w-9 h-9 rounded-full hidden sm:block" />
          <Skeleton className="w-28 h-9 rounded-full" />
        </div>
      </header>

      {/* 2. Hero Section Wireframe */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          {/* Left Media Box Wireframe */}
          <div className="relative w-full aspect-[1.05/1] max-w-[480px] mx-auto rounded-[2.5rem] border border-blue-200/50 dark:border-neutral-800 bg-blue-50/30 dark:bg-neutral-900/40 p-4 flex items-center justify-center overflow-hidden">
            <Skeleton className="w-full h-full rounded-[2rem]" />
          </div>

          {/* Right Text & Content Wireframe */}
          <div className="space-y-5 max-w-xl">
            {/* Status pill wireframe */}
            <Skeleton className="w-40 h-6 rounded-full" />

            {/* Headline wireframe lines */}
            <div className="space-y-2.5">
              <Skeleton className="w-4/5 h-10 sm:h-12 rounded-xl" />
              <Skeleton className="w-3/5 h-10 sm:h-12 rounded-xl" />
            </div>

            {/* Subtitle wireframe */}
            <div className="space-y-2 pt-1">
              <Skeleton className="w-full h-4 rounded-md" />
              <Skeleton className="w-5/6 h-4 rounded-md" />
            </div>

            {/* Micro feature pills wireframe */}
            <div className="flex flex-wrap gap-2 pt-2">
              <Skeleton className="w-28 h-6 rounded-full" />
              <Skeleton className="w-32 h-6 rounded-full" />
              <Skeleton className="w-28 h-6 rounded-full" />
            </div>

            {/* Action buttons wireframe */}
            <div className="flex gap-4 pt-3">
              <Skeleton className="w-36 h-11 rounded-2xl" />
              <Skeleton className="w-36 h-11 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Section Cards Grid Wireframe */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 border-t border-blue-100/40 dark:border-neutral-800/60">
        <div className="text-center max-w-md mx-auto mb-8 space-y-2">
          <Skeleton className="w-24 h-4 rounded-full mx-auto" />
          <Skeleton className="w-56 h-7 rounded-lg mx-auto" />
          <Skeleton className="w-72 h-3.5 rounded-md mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((cardId) => (
            <div
              key={cardId}
              className="p-5 rounded-3xl border border-blue-100/70 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 space-y-4"
            >
              <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Skeleton className="w-32 h-5 rounded-md" />
                  <Skeleton className="w-14 h-5 rounded-full" />
                </div>
                <Skeleton className="w-full h-3.5 rounded-md" />
                <Skeleton className="w-4/5 h-3.5 rounded-md" />
              </div>
              <Skeleton className="w-full h-10 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
