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
    <div className="pt-24 pb-4 sm:pt-28 sm:pb-6 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs with generous tap area */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center flex-wrap gap-1 text-xs sm:text-sm text-[#604E4B] dark:text-slate-400 mb-2.5">
            <Link to="/" className="py-1 px-1 hover:text-[#015de4] transition-colors font-medium">
              Home
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <span key={idx} className="flex items-center gap-1">
                <ChevronRight size={13} className="opacity-50 shrink-0" />
                {bc.href ? (
                  <Link to={bc.href} className="py-1 px-1 hover:text-[#015de4] transition-colors font-medium">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="py-1 px-1 font-bold text-[#1E100D] dark:text-slate-200">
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
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E100D] dark:text-white tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h1>

          {badge && (
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold uppercase tracking-wider border border-blue-200/60 dark:border-blue-900/50 shadow-2xs">
              {badge}
            </span>
          )}
        </div>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-2 text-xs sm:text-sm md:text-base text-[#4A3E3D] dark:text-slate-300 font-normal max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
