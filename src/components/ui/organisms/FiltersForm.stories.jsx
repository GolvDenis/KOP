import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import { DEFAULT_FILTERS } from '../../../constants/launchFilters.js'
import FiltersForm from './FiltersForm.jsx'

const handleReset = fn()

function FiltersFormState({ filters: initialFilters, onChange, onReset, ...props }) {
  const [filters, setFilters] = useState(initialFilters)

  function handleChange(name, value) {
    onChange?.(name, value)
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  function resetFilters() {
    onReset?.()
    setFilters(initialFilters)
  }

  return (
    <FiltersForm
      {...props}
      filters={filters}
      onChange={handleChange}
      onReset={resetFilters}
    />
  )
}

const meta = preview.meta({
  component: FiltersForm,
  tags: ['autodocs'],
  args: {
    filters: DEFAULT_FILTERS,
    agencyOptions: ['SpaceX', 'NASA', 'ESA'],
    isRefreshing: false,
    onChange: fn(),
    onReset: handleReset,
  },
  render: (args) => <FiltersFormState {...args} />,
})

export default meta

export const Default = meta.story({})

export const Refreshing = meta.story({
  args: {
    isRefreshing: true,
    filters: { ...DEFAULT_FILTERS, search: 'Falcon', agency: 'SpaceX' },
  },
})

export const Interaction = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    args.onChange.mockClear()
    handleReset.mockClear()
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Пошук' }),
      'Falcon',
    )
    await expect(args.onChange).toHaveBeenCalledWith('search', 'F')
    await userEvent.click(canvas.getByRole('button', { name: 'Скинути' }))
    await expect(handleReset).toHaveBeenCalledTimes(1)
  },
})
