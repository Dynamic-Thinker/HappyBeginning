import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeaderProps {
  badge?: string
  title: string
  subtitle?: string
  breadcrumbs?: BreadcrumbItem[]
}

export default function PageHeader({ badge, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="pt-20 pb-3 sm:pt-24 sm:pb-4 border-b border-blue-100/60 dark:border-neutral-800 bg-[#FFFDF9]/90 dark:bg-neutral-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-[11px] text-[#604E4B] dark:text-slate-400 mb-1.5">
            <Link to="/" className="hover:text-[#015de4] transition-colors font-medium">
              Home
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ChevronRight size={11} className="opacity-50" />
                {bc.href ? (
                  <Link to={bc.href} className="hover:text-[#015de4] transition-colors font-medium">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="font-bold text-[#1E100D] dark:text-slate-200">
                    {bc.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Compact Title Row with optional badge */}
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h1
            className="text-2xl sm:text-3xl font-black text-[#1E100D] dark:text-white tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {title}
          </h1>

          {badge && (
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-[#015de4] dark:text-[#3b82f6] text-[10px] font-bold uppercase tracking-wider border border-blue-200/60 dark:border-blue-900/50 shadow-xs">
              {badge}
            </span>
          )}
        </div>

        {/* Subtitle (Short, high contrast warm chocolate) */}
        {subtitle && (
          <p className="mt-1 text-xs sm:text-sm text-[#4A3E3D] dark:text-slate-300 font-normal max-w-3xl line-clamp-1 sm:line-clamp-none">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
