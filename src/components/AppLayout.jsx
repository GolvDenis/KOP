import { Box, Container, Link as MuiLink, Stack, Typography } from '@mui/material'
import { NavLink, Outlet } from 'react-router'
import ActiveFiltersIndicator from './ActiveFiltersIndicator.jsx'
import FavoritesCounter from './FavoritesCounter.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function AppLayout() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Box
          component="header"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <MuiLink component={NavLink} to="/" underline="none" color="inherit">
            <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
              🚀 Космічні запуски
            </Typography>
          </MuiLink>

          <Stack direction="row" spacing={1.5} alignItems="center" useFlexGap flexWrap="wrap">
            <ActiveFiltersIndicator />
            <FavoritesCounter />
            <ThemeToggle />
          </Stack>
        </Box>

        <Box component="main" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Outlet />
        </Box>
      </Container>
    </Box>
  )
}
