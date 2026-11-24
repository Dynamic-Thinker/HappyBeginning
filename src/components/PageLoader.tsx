export default function PageLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 space-y-4 text-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-3 border-blue-100 dark:border-neutral-800" />
        <div className="absolute inset-0 rounded-full border-3 border-transparent border-t-[#015de4] dark:border-t-[#3b82f6] animate-spin" />
      </div>
      <p className="text-xs font-semibold text-[#604E4B] dark:text-slate-400">
        Loading sweet beginnings...
      </p>
    </div>
  )
}
