import { useSelector } from 'react-redux'
import { selectTheme } from '../store/selectors.js'

export default function ThemeRoot({ children }) {
  const theme = useSelector(selectTheme)

  return (
    <div className={`theme-root theme-root--${theme}`}>{children}</div>
  )
}
