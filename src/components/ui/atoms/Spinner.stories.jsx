import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import Spinner from './Spinner.jsx'

const meta = preview.meta({
  component: Spinner,
  tags: ['autodocs'],
})

export default meta

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toBeInTheDocument()
  },
})

export const WithLabel = meta.story({
  args: { label: 'Завантаження місій…' },
})

export const Large = meta.story({
  args: { size: 48, label: 'Завантаження…' },
})
