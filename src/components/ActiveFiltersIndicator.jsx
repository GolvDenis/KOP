import { useSelector } from 'react-redux'
import { selectActiveFiltersCount } from '../store/selectors.js'

export default function ActiveFiltersIndicator() {
  const activeCount = useSelector(selectActiveFiltersCount)

  if (activeCount === 0) return null

  return (
    <span className="filters-badge">Активних фільтрів: {activeCount}</span>
  )
}
