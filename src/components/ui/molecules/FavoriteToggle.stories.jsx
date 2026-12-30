import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import FavoriteToggle from './FavoriteToggle.jsx'

const handleToggle = fn()

const meta = preview.meta({
  component: FavoriteToggle,
  tags: ['autodocs'],
  args: {
    active: false,
    onToggle: handleToggle,
  },
})

export default meta

export const Default = meta.story({})

export const Active = meta.story({
  args: { active: true },
})

export const WithLabel = meta.story({
  args: { withLabel: true },
})

export const ActiveWithLabel = meta.story({
  args: { active: true, withLabel: true },
})

export const Toggle = meta.story({
  play: async ({ canvas, userEvent }) => {
    handleToggle.mockClear()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Додати до обраного' }),
    )
    await expect(handleToggle).toHaveBeenCalledTimes(1)
  },
})
