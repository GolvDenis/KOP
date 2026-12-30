import preview from '../../../../.storybook/preview.jsx'
import KpiCard from './KpiCard.jsx'

const meta = preview.meta({
  component: KpiCard,
  tags: ['autodocs'],
  args: {
    title: 'Найближчий запуск',
    value: '2 дні',
    caption: 'Falcon 9 · 12.05.2026',
  },
})

export default meta

export const Default = meta.story({})

export const Loading = meta.story({
  args: { value: '…', caption: 'Завантаження…' },
})

export const WithoutCaption = meta.story({
  args: { caption: undefined },
})

export const ErrorState = meta.story({
  args: { value: '—', caption: 'Дані недоступні' },
})
