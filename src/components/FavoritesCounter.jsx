import { useSelector } from 'react-redux'
import Badge from './ui/atoms/Badge.jsx'
import { selectFavoritesCount } from '../store/selectors.js'

export default function FavoritesCounter() {
  const count = useSelector(selectFavoritesCount)

  if (count === 0) return null

  return <Badge tone="warning" label={`Обране: ${count}`} />
}
