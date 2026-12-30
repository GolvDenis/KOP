import { Chip } from '@mui/material'

const TONE_COLOR = {
  neutral: 'default',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'error',
  info: 'info',
}

export default function Badge({
  label,
  tone = 'neutral',
  variant = 'outlined',
  size = 'small',
  ...props
}) {
  return (
    <Chip
      label={label}
      color={TONE_COLOR[tone] ?? 'default'}
      variant={variant}
      size={size}
      {...props}
    />
  )
}
