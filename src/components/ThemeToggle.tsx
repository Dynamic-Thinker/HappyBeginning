import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="flex items-center justify-center w-10 h-10 rounded-full border border-blue-100 hover:bg-blue-50 dark:border-neutral-700 dark:hover:bg-neutral-800 transition-colors duration-200 cursor-pointer"
    >
      {theme === 'light' ? (
        <Moon size={18} strokeWidth={2} className="text-[#015de4]" />
      ) : (
        <Sun size={18} strokeWidth={2} className="text-yellow-400" />
      )}
    </button>
  )
}
