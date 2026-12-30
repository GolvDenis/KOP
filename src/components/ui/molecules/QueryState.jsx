import { Stack, Typography } from '@mui/material'
import Button from '../atoms/Button.jsx'
import Spinner from '../atoms/Spinner.jsx'

export default function QueryState({ variant, message, onRetry }) {
  if (variant === 'loading') {
    return (
      <Stack spacing={1.5} sx={{ py: 3 }} role="status">
        <Spinner label={message ?? 'Завантаження місій…'} />
      </Stack>
    )
  }

  if (variant === 'error') {
    return (
      <Stack alignItems="center" spacing={1.5} sx={{ py: 3 }} role="alert">
        <Typography variant="body2" color="error.main">
          {message ?? 'Не вдалося завантажити дані.'}
        </Typography>
        {onRetry && (
          <Button variant="secondary" size="small" onClick={onRetry}>
            Спробувати ще раз
          </Button>
        )}
      </Stack>
    )
  }

  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ py: 3, textAlign: 'center' }}
    >
      {message ?? 'За цими фільтрами місій не знайдено.'}
    </Typography>
  )
}
