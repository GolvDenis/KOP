import { Button as MuiButton } from '@mui/material'

const VARIANT_MAP = {
  primary: { muiVariant: 'contained', color: 'primary' },
  secondary: { muiVariant: 'outlined', color: 'inherit' },
  ghost: { muiVariant: 'text', color: 'inherit' },
  danger: { muiVariant: 'contained', color: 'error' },
}

export default function Button({
  variant = 'primary',
  size = 'medium',
  children,
  ...props
}) {
  const config = VARIANT_MAP[variant] ?? VARIANT_MAP.primary

  return (
    <MuiButton
      variant={config.muiVariant}
      color={config.color}
      size={size}
      {...props}
    >
      {children}
    </MuiButton>
  )
}
