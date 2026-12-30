import preview from '../../../../.storybook/preview.jsx'
import Select from './Select.jsx'

const OPTIONS = [
  { value: 'spacex', label: 'SpaceX' },
  { value: 'nasa', label: 'NASA' },
  { value: 'esa', label: 'ESA' },
]

const meta = preview.meta({
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Агенція',
    name: 'agency',
    placeholder: 'Усі агенції',
    options: OPTIONS,
    defaultValue: '',
  },
})

export default meta

export const Default = meta.story({})

export const Selected = meta.story({
  args: { defaultValue: 'nasa' },
})

export const ErrorState = meta.story({
  args: {
    defaultValue: '',
    error: true,
    helperText: 'Оберіть агенцію',
  },
})

export const Disabled = meta.story({
  args: { defaultValue: '', disabled: true },
})
