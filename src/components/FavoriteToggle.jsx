import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/favoritesSlice.js'
import { selectIsFavorite } from '../store/selectors.js'
import FavoriteToggleButton from './ui/molecules/FavoriteToggle.jsx'

export default function FavoriteToggle({ launchId, withLabel = false }) {
  const dispatch = useDispatch()
  const active = useSelector((state) => selectIsFavorite(state, launchId))

  return (
    <FavoriteToggleButton
      active={active}
      onToggle={() => dispatch(toggleFavorite(launchId))}
      withLabel={withLabel}
    />
  )
}
