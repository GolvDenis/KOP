import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import { createAppTheme } from '../src/theme.js'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Тема застосунку',
      toolbar: {
        title: 'Тема',
        icon: 'mirror',
        items: [
          { value: 'dark', title: 'Темна' },
          { value: 'light', title: 'Світла' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
  },
  decorators: [
    (Story, context) => {
      const mode = context.globals.theme === 'light' ? 'light' : 'dark'
      const theme = createAppTheme(mode)

      return (
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Box
            sx={{
              minHeight: '100vh',
              p: 3,
              bgcolor: 'background.default',
              color: 'text.primary',
            }}
          >
            <Story />
          </Box>
        </ThemeProvider>
      )
    },
  ],
})
