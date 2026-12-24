import { useTheme } from '../hooks/useTheme.js'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextThemeLabel = theme === 'dark' ? 'Світла тема' : 'Темна тема'

  return (
    <button
      type="button"
      className="btn btn--ghost theme-toggle"
      onClick={toggleTheme}
      aria-label={`Увімкнути: ${nextThemeLabel}`}
    >
      {nextThemeLabel}
    </button>
  )
}
