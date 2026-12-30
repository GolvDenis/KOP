import { Box, Link as MuiLink, Typography } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { selectFavoriteIdsSet } from '../../../store/selectors.js'
import { formatLaunchDate } from '../../../utils/launches.js'
import DataTable from '../molecules/DataTable.jsx'
import StatusBadge from '../molecules/StatusBadge.jsx'
import FavoriteToggle from '../../FavoriteToggle.jsx'

const COLUMNS = [
  {
    key: 'name',
    label: 'Місія',
    sortable: true,
    render: (launch) => (
      <MuiLink
        component={RouterLink}
        to={`/launch/${launch.id}`}
        underline="hover"
        color="inherit"
        onClick={(event) => event.stopPropagation()}
      >
        {launch.name}
      </MuiLink>
    ),
  },
  { key: 'agency', label: 'Агенція', sortable: true },
  { key: 'rocket', label: 'Ракета' },
  { key: 'pad', label: 'Майданчик' },
  {
    key: 'status',
    label: 'Статус',
    render: (launch) => <StatusBadge status={launch.status} />,
  },
  {
    key: 'net',
    label: 'Дата (NET)',
    sortable: true,
    render: (launch) => formatLaunchDate(launch.net),
  },
  {
    key: 'favorite',
    label: 'Обране',
    align: 'center',
    width: 72,
    render: (launch) => <FavoriteToggle launchId={launch.id} />,
  },
]

export default function MissionsTable({
  launches,
  totalCount,
  sortKey,
  sortDirection,
  onSort,
}) {
  const navigate = useNavigate()
  const favoriteIds = useSelector(selectFavoriteIdsSet)

  return (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mb: 1 }}
      >
        {totalCount > launches.length
          ? `Показано ${launches.length} із ${totalCount}`
          : `Усього: ${totalCount}`}
      </Typography>

      <DataTable
        ariaLabel="Місії"
        columns={COLUMNS}
        rows={launches}
        rowKey={(launch) => launch.id}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={onSort}
        onRowClick={(launch) => navigate(`/launch/${launch.id}`)}
        isRowHighlighted={(launch) => favoriteIds.has(launch.id)}
      />
    </Box>
  )
}
