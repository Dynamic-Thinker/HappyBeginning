import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="flex items-center justify-center w-10 h-10 rounded-full border border-current/20 hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
      style={{ color: 'var(--color-text)' }}
    >
      {theme === 'light' ? (
        <Moon size={18} strokeWidth={1.8} />
      ) : (
        <Sun size={18} strokeWidth={1.8} />
      )}
    </button>
  )
}
