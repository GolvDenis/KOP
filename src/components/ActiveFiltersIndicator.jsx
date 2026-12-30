import { useSelector } from 'react-redux'
import Badge from './ui/atoms/Badge.jsx'
import { selectActiveFiltersCount } from '../store/selectors.js'

export default function ActiveFiltersIndicator() {
  const activeCount = useSelector(selectActiveFiltersCount)

  if (activeCount === 0) return null

  return <Badge tone="info" label={`Активних фільтрів: ${activeCount}`} />
}
