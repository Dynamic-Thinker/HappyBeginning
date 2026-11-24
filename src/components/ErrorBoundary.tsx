import React, { Component, ErrorInfo, ReactNode } from 'react'
import { Sparkles, RefreshCw } from 'lucide-react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  }

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Happy Beginning:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#FFFDF9] to-[#FFF8EE] dark:from-[#070d1e] dark:to-[#0c1630]">
          <div className="max-w-md mx-auto p-8 rounded-3xl bg-white/90 dark:bg-[#0c1630]/90 backdrop-blur-xl border border-blue-200/60 dark:border-neutral-800 shadow-2xl space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-[#015de4] flex items-center justify-center mx-auto">
              <Sparkles size={28} />
            </div>
            <h2 className="text-2xl font-black text-[#1E100D] dark:text-white">
              Something Needs a Sweet Reset
            </h2>
            <p className="text-sm text-[#3E2F2C] dark:text-slate-300 font-light leading-relaxed">
              We encountered an unexpected glitch while loading this page. Click below to refresh or return to the menu.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#015de4] text-white text-xs font-bold shadow-md hover:bg-blue-700 active:scale-95 transition-all min-h-[44px]"
              >
                <RefreshCw size={14} />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-slate-100 dark:bg-neutral-800 text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-200 active:scale-95 transition-all min-h-[44px]"
              >
                Return to Home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
