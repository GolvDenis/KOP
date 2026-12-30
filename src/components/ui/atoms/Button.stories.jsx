import { Stack } from '@mui/material'
import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import Button from './Button.jsx'

const handleClick = fn()

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Кнопка',
    onClick: handleClick,
  },
})

export default meta

export const Primary = meta.story({
  args: { variant: 'primary' },
})

export const Secondary = meta.story({
  args: { variant: 'secondary' },
})

export const Ghost = meta.story({
  args: { variant: 'ghost' },
})

export const Danger = meta.story({
  args: { variant: 'danger' },
})

export const Sizes = meta.story({
  render: (args) => (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Button {...args} size="small">
        Мала
      </Button>
      <Button {...args} size="medium">
        Середня
      </Button>
      <Button {...args} size="large">
        Велика
      </Button>
    </Stack>
  ),
})

export const Disabled = meta.story({
  args: { disabled: true },
})

export const Click = meta.story({
  args: { children: 'Натиснути' },
  play: async ({ canvas, userEvent }) => {
    handleClick.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Натиснути' }))
    await expect(handleClick).toHaveBeenCalledTimes(1)
  },
})
