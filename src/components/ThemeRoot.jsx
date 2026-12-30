import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import { selectTheme } from '../store/selectors.js'
import { createAppTheme } from '../theme.js'

export default function ThemeRoot({ children }) {
  const themeMode = useSelector(selectTheme)
  const theme = useMemo(() => createAppTheme(themeMode), [themeMode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          color: 'text.primary',
          colorScheme: themeMode,
        }}
      >
        {children}
      </Box>
    </ThemeProvider>
  )
}
