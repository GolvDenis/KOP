import { Box, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'
import Button from '../components/ui/atoms/Button.jsx'
import Card from '../components/ui/atoms/Card.jsx'
import DetailRow from '../components/ui/molecules/DetailRow.jsx'
import QueryState from '../components/ui/molecules/QueryState.jsx'
import StatusBadge from '../components/ui/molecules/StatusBadge.jsx'
import FavoriteToggle from '../components/FavoriteToggle.jsx'
import { useLaunchDetails } from '../hooks/useLaunchDetails.js'
import { formatLaunchDate } from '../utils/launches.js'

export default function LaunchDetailsPage() {
  const { id } = useParams()
  const { launch, loading, error, notFound, retry } = useLaunchDetails(id)

  if (notFound) {
    return (
      <Card>
        <Stack spacing={1.5} alignItems="flex-start">
          <Typography variant="h5" component="h2">
            Місію не знайдено
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Запуск із ідентифікатором «{id}» не існує.
          </Typography>
          <Button component={Link} to="/" variant="secondary" size="small">
            ← Назад до списку
          </Button>
        </Stack>
      </Card>
    )
  }

  if (loading && !launch) {
    return (
      <Card>
        <QueryState variant="loading" message="Завантаження місії…" />
      </Card>
    )
  }

  if (error && !launch) {
    return (
      <Card>
        <Stack spacing={1.5} alignItems="flex-start">
          <QueryState variant="error" message={error} onRetry={retry} />
          <Button component={Link} to="/" variant="secondary" size="small">
            ← Назад до списку
          </Button>
        </Stack>
      </Card>
    )
  }

  if (!launch) return null

  const windowText = launch.windowStart
    ? launch.windowEnd && launch.windowEnd !== launch.windowStart
      ? `${formatLaunchDate(launch.windowStart)} — ${formatLaunchDate(launch.windowEnd)}`
      : formatLaunchDate(launch.windowStart)
    : '—'
  const probabilityText =
    launch.probability != null ? `${launch.probability}%` : '—'

  return (
    <Stack spacing={2.5}>
      <Button
        component={Link}
        to="/"
        variant="secondary"
        size="small"
        sx={{ alignSelf: 'flex-start' }}
      >
        ← Назад до списку
      </Button>

      <Card>
        <Stack spacing={2}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            spacing={2}
            useFlexGap
            flexWrap="wrap"
          >
            <Box>
              <Typography variant="h4" component="h2">
                {launch.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatLaunchDate(launch.net)}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1.5} alignItems="center" useFlexGap flexWrap="wrap">
              <FavoriteToggle launchId={launch.id} withLabel />
              <StatusBadge status={launch.status} />
            </Stack>
          </Stack>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ whiteSpace: 'pre-line', lineHeight: 1.6 }}
          >
            {launch.description}
          </Typography>

          {launch.imageUrl && (
            <Box
              component="img"
              src={launch.imageUrl}
              alt={launch.name}
              sx={{
                display: 'block',
                width: '100%',
                maxHeight: 360,
                objectFit: 'cover',
                borderRadius: 2,
                border: 1,
                borderColor: 'divider',
              }}
            />
          )}
        </Stack>
      </Card>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 2.5,
        }}
      >
        <Card title="Ракета">
          <Stack component="dl" spacing={0} sx={{ m: 0 }}>
            <DetailRow label="Конфігурація" value={launch.rocket} />
            <DetailRow label="Повна назва" value={launch.rocketFullName} />
            <DetailRow label="Сімейство" value={launch.rocketFamily} />
          </Stack>
        </Card>

        <Card title="Майданчик">
          <Stack component="dl" spacing={0} sx={{ m: 0 }}>
            <DetailRow label="Майданчик" value={launch.pad} />
            <DetailRow label="Локація" value={launch.padLocation} />
            <DetailRow label="Країна" value={launch.padCountry} />
          </Stack>
        </Card>

        <Card title="Статус">
          <Stack component="dl" spacing={0} sx={{ m: 0 }}>
            <DetailRow label="Статус" value={launch.statusName} />
            <DetailRow label="Код" value={launch.status} />
            <DetailRow label="Опис" value={launch.statusDescription} />
          </Stack>
        </Card>

        <Card title="Агенція">
          <Stack component="dl" spacing={0} sx={{ m: 0 }}>
            <DetailRow label="Назва" value={launch.agency} />
            <DetailRow label="Тип" value={launch.agencyType} />
            <DetailRow label="Країна" value={launch.agencyCountry} />
          </Stack>
        </Card>

        <Card title="Місія">
          <Stack component="dl" spacing={0} sx={{ m: 0 }}>
            <DetailRow label="Тип місії" value={launch.missionType} />
            <DetailRow label="Орбіта" value={launch.orbit} />
            <DetailRow label="Вікно запуску" value={windowText} />
            <DetailRow label="Ймовірність" value={probabilityText} />
          </Stack>
        </Card>
      </Box>

      {launch.infoUrl && (
        <Button
          component="a"
          href={launch.infoUrl}
          target="_blank"
          rel="noreferrer"
          variant="secondary"
          size="small"
          sx={{ alignSelf: 'flex-start' }}
        >
          Деталі на The Space Devs
        </Button>
      )}
    </Stack>
  )
}
