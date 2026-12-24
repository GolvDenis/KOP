import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/favoritesSlice.js'
import { selectIsFavorite } from '../store/selectors.js'

export default function FavoriteToggle({ launchId, withLabel = false }) {
  const dispatch = useDispatch()
  const isFavorite = useSelector((state) =>
    selectIsFavorite(state, launchId),
  )

  function handleClick(event) {
    event.stopPropagation()
    dispatch(toggleFavorite(launchId))
  }

  return (
    <button
      type="button"
      className={`favorite-btn ${isFavorite ? 'favorite-btn--active' : ''} ${withLabel ? 'favorite-btn--labeled' : ''}`}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite ? 'Видалити з обраного' : 'Додати до обраного'
      }
      onClick={handleClick}
    >
      <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
      {withLabel && (
        <span>{isFavorite ? 'В обраному' : 'До обраного'}</span>
      )}
    </button>
  )
}
