import { expect, fn } from 'storybook/test'
import preview from '../../../../.storybook/preview.jsx'
import DataTable from './DataTable.jsx'

const ROWS = [
  { id: 1, name: 'Falcon 9 Block 5', agency: 'SpaceX', date: '12.05.2026' },
  { id: 2, name: 'SLS Block 1', agency: 'NASA', date: '20.06.2026' },
  { id: 3, name: 'Ariane 6', agency: 'ESA', date: '01.07.2026' },
]

const COLUMNS = [
  { key: 'name', label: 'Місія', sortable: true },
  { key: 'agency', label: 'Агенція', sortable: true },
  { key: 'date', label: 'Дата', sortable: true },
]

const handleRowClick = fn()
const handleSort = fn()

const meta = preview.meta({
  component: DataTable,
  tags: ['autodocs'],
  args: {
    ariaLabel: 'Запуски',
    columns: COLUMNS,
    rows: ROWS,
    sortKey: 'date',
    sortDirection: 'asc',
    onSort: handleSort,
    onRowClick: handleRowClick,
  },
})

export default meta

export const Default = meta.story({})

export const Sortable = meta.story({
  play: async ({ canvas, userEvent }) => {
    handleSort.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Місія' }))
    await expect(handleSort).toHaveBeenCalledWith('name')
  },
})

export const RowClick = meta.story({
  play: async ({ canvas, userEvent }) => {
    handleRowClick.mockClear()
    await userEvent.click(canvas.getByText('Falcon 9 Block 5'))
    await expect(handleRowClick).toHaveBeenCalledWith(ROWS[0])
  },
})

export const HighlightedRow = meta.story({
  args: {
    isRowHighlighted: (row) => row.id === 2,
  },
})

export const Empty = meta.story({
  args: {
    rows: [],
    emptyMessage: 'Місій не знайдено',
  },
})
