import { Card as MuiCard, CardContent, Stack, Typography } from '@mui/material'

export default function Card({
  title,
  subtitle,
  actions,
  children,
  variant = 'outlined',
  ...props
}) {
  const hasHeader = Boolean(title || subtitle || actions)

  return (
    <MuiCard variant={variant} {...props}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {hasHeader && (
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={1.5}
            useFlexGap
            flexWrap="wrap"
          >
            <Stack spacing={0.25}>
              {title && (
                <Typography variant="overline" component="h3" color="text.secondary">
                  {title}
                </Typography>
              )}
              {subtitle && (
                <Typography variant="subtitle1" component="p" sx={{ fontWeight: 600 }}>
                  {subtitle}
                </Typography>
              )}
            </Stack>
            {actions}
          </Stack>
        )}
        {children}
      </CardContent>
    </MuiCard>
  )
}
