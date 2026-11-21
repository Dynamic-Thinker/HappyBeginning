import { Link } from 'react-router-dom'
import { ChevronRight, Sparkles } from 'lucide-react'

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
    <div className="pt-28 pb-12 sm:pt-32 sm:pb-16 bg-gradient-to-b from-blue-50/80 via-blue-50/30 to-transparent dark:from-blue-950/40 dark:via-neutral-900/40 dark:to-transparent border-b border-blue-100/60 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
            <Link to="/" className="hover:text-[#015de4] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ChevronRight size={12} className="opacity-60" />
                {bc.href ? (
                  <Link to={bc.href} className="hover:text-[#015de4] transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {bc.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Badge */}
        {badge && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-900/50 text-[#015de4] dark:text-[#3b82f6] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles size={14} />
            <span>{badge}</span>
          </div>
        )}

        {/* H1 Heading */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
