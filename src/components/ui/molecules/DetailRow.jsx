import { Box, Typography } from '@mui/material'

export default function DetailRow({ label, value }) {
  return (
    <Box
      component="div"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'minmax(130px, 170px) 1fr' },
        gap: { xs: 0.25, sm: 2 },
        py: 1,
        borderBottom: 1,
        borderColor: 'divider',
        '&:last-child': { borderBottom: 0 },
      }}
    >
      <Typography component="dt" variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 500 }}>
        {value || '—'}
      </Typography>
    </Box>
  )
}
