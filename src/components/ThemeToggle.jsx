import { useDispatch, useSelector } from 'react-redux'
import { selectTheme } from '../store/selectors.js'
import { toggleTheme } from '../store/themeSlice.js'

export default function ThemeToggle() {
  const dispatch = useDispatch()
  const theme = useSelector(selectTheme)
  const nextThemeLabel = theme === 'dark' ? 'Світла тема' : 'Темна тема'

  return (
    <button
      type="button"
      className="btn btn--ghost theme-toggle"
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Увімкнути: ${nextThemeLabel}`}
    >
      {nextThemeLabel}
    </button>
  )
}
