import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import QueryState from './QueryState.jsx'

const handleRetry = fn()

const meta = preview.meta({
  component: QueryState,
  tags: ['autodocs'],
  args: {
    variant: 'empty',
  },
})

export default meta

export const Empty = meta.story({})

export const Loading = meta.story({
  args: { variant: 'loading', message: 'Завантаження місій…' },
})

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    variant: 'error',
    message: 'Не вдалося завантажити дані.',
    onRetry: handleRetry,
  },
  play: async ({ canvas, userEvent }) => {
    handleRetry.mockClear()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Спробувати ще раз' }),
    )
    await expect(handleRetry).toHaveBeenCalledTimes(1)
  },
})
