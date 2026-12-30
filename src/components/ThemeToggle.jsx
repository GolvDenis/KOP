import { useDispatch, useSelector } from 'react-redux'
import Button from './ui/atoms/Button.jsx'
import { selectTheme } from '../store/selectors.js'
import { toggleTheme } from '../store/themeSlice.js'

export default function ThemeToggle() {
  const dispatch = useDispatch()
  const theme = useSelector(selectTheme)
  const nextThemeLabel = theme === 'dark' ? 'Світла тема' : 'Темна тема'

  return (
    <Button
      variant="secondary"
      size="small"
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Увімкнути: ${nextThemeLabel}`}
    >
      {nextThemeLabel}
    </Button>
  )
}
