import { useFilters } from '../hooks/useFilters.js'

export default function ActiveFiltersIndicator() {
  const { activeCount } = useFilters()

  if (activeCount === 0) return null

  return (
    <span className="filters-badge">Активних фільтрів: {activeCount}</span>
  )
}
