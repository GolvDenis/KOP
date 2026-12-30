import { CircularProgress, Stack, Typography } from '@mui/material'

export default function Spinner({
  size = 24,
  label,
  color = 'primary',
  ...props
}) {
  if (!label) {
    return (
      <CircularProgress
        size={size}
        color={color}
        aria-label="Завантаження"
        {...props}
      />
    )
  }

  return (
    <Stack alignItems="center" spacing={1} role="status">
      <CircularProgress size={size} color={color} aria-label={label} {...props} />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  )
}
