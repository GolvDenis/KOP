import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import Input from './Input.jsx'

const meta = preview.meta({
  component: Input,
  tags: ['autodocs'],
  args: {
    label: 'Пошук',
    name: 'search',
    placeholder: 'Назва місії',
  },
})

export default meta

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Пошук' })
    await userEvent.type(input, 'Apollo')
    await expect(input).toHaveValue('Apollo')
  },
})

export const WithValue = meta.story({
  args: { value: 'Artemis', onChange: () => {} },
})

export const DateField = meta.story({
  args: {
    label: 'Дата від',
    name: 'dateFrom',
    type: 'date',
    value: '',
    slotProps: { inputLabel: { shrink: true } },
  },
})

export const ErrorState = meta.story({
  args: {
    value: 'bad',
    error: true,
    helperText: 'Некоректне значення',
  },
})

export const Disabled = meta.story({
  args: { value: '', disabled: true },
})
