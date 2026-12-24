import { useSelector } from 'react-redux'
import { selectFavoritesCount } from '../store/selectors.js'

export default function FavoritesCounter() {
  const count = useSelector(selectFavoritesCount)

  if (count === 0) return null

  return <span className="filters-badge">Обране: {count}</span>
}
