import { createTheme } from '@mui/material/styles'

export const designTokens = {
  fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  spacing: 8,
  radii: {
    sm: 8,
    md: 10,
    lg: 14,
    full: 999,
  },
  typography: {
    h1: { fontSize: 28, fontWeight: 700 },
    h2: { fontSize: 24, fontWeight: 700 },
    h3: { fontSize: 32, fontWeight: 700 },
    h4: { fontSize: 22, fontWeight: 700 },
    h5: { fontSize: 20, fontWeight: 700 },
    h6: { fontSize: 18, fontWeight: 600 },
    overline: { fontSize: 12, fontWeight: 500, letterSpacing: '0.08em' },
  },
  shadows: {
    light: {
      sm: '0 1px 2px rgba(16, 24, 40, 0.06)',
      md: '0 4px 12px rgba(16, 24, 40, 0.10)',
    },
    dark: {
      sm: '0 1px 2px rgba(0, 0, 0, 0.35)',
      md: '0 6px 18px rgba(0, 0, 0, 0.45)',
    },
  },
  palettes: {
    dark: {
      background: { default: '#0b1020', paper: '#151b2e' },
      text: { primary: '#e6e9f2', secondary: '#8b93ad' },
      divider: '#2a3350',
      primary: { main: '#2f6ae0', contrastText: '#ffffff' },
      info: { main: '#38bdf8' },
      success: { main: '#3ddc97' },
      warning: { main: '#f6c85f' },
      error: { main: '#ff6b6b' },
    },
    light: {
      background: { default: '#f3f5fb', paper: '#ffffff' },
      text: { primary: '#1a2238', secondary: '#5f6b85' },
      divider: '#d7deee',
      primary: { main: '#2563eb', contrastText: '#ffffff' },
      info: { main: '#0284c7' },
      success: { main: '#0e9f6e' },
      warning: { main: '#b7791f' },
      error: { main: '#d64545' },
    },
  },
}

export function createAppTheme(mode = 'dark') {
  const shadowTokens = designTokens.shadows[mode] ?? designTokens.shadows.dark
  const shadows = [
    'none',
    ...Array.from({ length: 24 }, (_, index) =>
      index < 12 ? shadowTokens.sm : shadowTokens.md,
    ),
  ]

  return createTheme({
    palette: {
      mode,
      ...designTokens.palettes[mode],
    },
    spacing: designTokens.spacing,
    shape: {
      borderRadius: designTokens.radii.md,
    },
    typography: {
      fontFamily: designTokens.fontFamily,
      ...designTokens.typography,
    },
    shadows,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            minHeight: '100vh',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: designTokens.radii.sm,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: designTokens.radii.lg,
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: 20,
            '&:last-child': {
              paddingBottom: 20,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: designTokens.palettes[mode].divider,
          },
          head: {
            color: designTokens.palettes[mode].text.secondary,
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          },
        },
      },
    },
  })
}
