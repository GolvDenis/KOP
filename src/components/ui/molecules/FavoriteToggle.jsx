import { IconButton } from '@mui/material'
import Button from '../atoms/Button.jsx'

export default function FavoriteToggle({
  active = false,
  onToggle,
  withLabel = false,
}) {
  const label = active ? 'Видалити з обраного' : 'Додати до обраного'
  const content = (
    <>
      <span aria-hidden="true">{active ? '★' : '☆'}</span>
      {withLabel && <span>{active ? 'В обраному' : 'До обраного'}</span>}
    </>
  )

  function handleClick(event) {
    event.stopPropagation()
    onToggle?.()
  }

  if (withLabel) {
    return (
      <Button
        variant="secondary"
        size="small"
        color={active ? 'warning' : 'inherit'}
        aria-pressed={active}
        title={label}
        onClick={handleClick}
        sx={{ gap: 0.75 }}
      >
        {content}
      </Button>
    )
  }

  return (
    <IconButton
      size="small"
      color={active ? 'warning' : 'default'}
      aria-pressed={active}
      aria-label={label}
      onClick={handleClick}
    >
      {content}
    </IconButton>
  )
}
