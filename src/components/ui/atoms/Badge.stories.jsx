import { Stack } from '@mui/material'
import preview from '../../../../.storybook/preview.jsx'
import Badge from './Badge.jsx'

const meta = preview.meta({
  component: Badge,
  tags: ['autodocs'],
  args: {
    label: 'Значок',
  },
})

export default meta

export const Neutral = meta.story({
  args: { tone: 'neutral' },
})

export const Primary = meta.story({
  args: { tone: 'primary' },
})

export const Success = meta.story({
  args: { tone: 'success' },
})

export const Warning = meta.story({
  args: { tone: 'warning' },
})

export const Danger = meta.story({
  args: { tone: 'danger' },
})

export const Info = meta.story({
  args: { tone: 'info' },
})

export const Filled = meta.story({
  args: { tone: 'success', variant: 'filled' },
})

export const AllTones = meta.story({
  render: () => (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
      <Badge label="Нейтральний" tone="neutral" />
      <Badge label="Основний" tone="primary" />
      <Badge label="Успіх" tone="success" />
      <Badge label="Попередження" tone="warning" />
      <Badge label="Помилка" tone="danger" />
      <Badge label="Інформація" tone="info" />
    </Stack>
  ),
})
