import { Box } from '@mui/material'
import KpiCard from './ui/molecules/KpiCard.jsx'
import { formatLaunchDate, formatRelativeLaunch } from '../utils/launches.js'

export default function KpiRow({
  nearest,
  totalCount,
  isLoading,
  hasError,
}) {
  let nearestValue = '—'
  let nearestCaption = 'Немає майбутніх запусків'

  if (isLoading) {
    nearestValue = '…'
    nearestCaption = 'Завантаження…'
  } else if (hasError) {
    nearestCaption = 'Дані недоступні'
  } else if (nearest) {
    nearestValue = formatRelativeLaunch(nearest.net)
    nearestCaption = `${nearest.name} · ${formatLaunchDate(nearest.net)}`
  }

  let countValue = totalCount
  let countCaption = 'За фільтром · Launch Library 2'

  if (isLoading) {
    countValue = '…'
    countCaption = 'Завантаження…'
  } else if (hasError) {
    countValue = '—'
    countCaption = 'Дані недоступні'
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
        gap: 2.5,
      }}
    >
      <KpiCard
        title="Найближчий запуск"
        value={nearestValue}
        caption={nearestCaption}
      />
      <KpiCard
        title="Майбутніх запусків"
        value={countValue}
        caption={countCaption}
      />
    </Box>
  )
}
