import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { getStatusTone } from '../constants/launchStatus.js'
import { selectFavoriteIdsSet } from '../store/selectors.js'
import { formatLaunchDate } from '../utils/launches.js'
import FavoriteToggle from './FavoriteToggle.jsx'

const COLUMNS = [
  { key: 'name', label: 'Місія', sortable: true },
  { key: 'agency', label: 'Агенція', sortable: true },
  { key: 'rocket', label: 'Ракета', sortable: false },
  { key: 'pad', label: 'Майданчик', sortable: false },
  { key: 'status', label: 'Статус', sortable: false },
  { key: 'net', label: 'Дата (NET)', sortable: true },
]

function getAriaSort(columnKey, sortKey, sortDirection) {
  if (columnKey !== sortKey) return 'none'
  return sortDirection === 'asc' ? 'ascending' : 'descending'
}

export default function MissionsTable({
  launches,
  totalCount,
  sortKey,
  sortDirection,
  onSort,
}) {
  const navigate = useNavigate()
  const favoriteIds = useSelector(selectFavoriteIdsSet)

  function openDetails(launchId) {
    navigate(`/launch/${launchId}`)
  }

  return (
    <div className="table-wrap">
      <p className="table-meta">
        {totalCount > launches.length
          ? `Показано ${launches.length} із ${totalCount}`
          : `Усього: ${totalCount}`}
      </p>

      <table className="missions-table">
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column.key}
                aria-sort={getAriaSort(column.key, sortKey, sortDirection)}
              >
                {column.sortable ? (
                  <button
                    type="button"
                    className="sort-btn"
                    onClick={() => onSort(column.key)}
                  >
                    {column.label}
                    {column.key === sortKey && (
                      <span aria-hidden="true">
                        {sortDirection === 'asc' ? ' ▲' : ' ▼'}
                      </span>
                    )}
                  </button>
                ) : (
                  column.label
                )}
              </th>
            ))}
            <th className="favorite-col">Обране</th>
          </tr>
        </thead>
        <tbody>
          {launches.map((launch) => {
            const isFavorite = favoriteIds.has(launch.id)

            return (
              <tr
                key={launch.id}
                className={`missions-table__row ${isFavorite ? 'missions-table__row--favorite' : ''}`}
                tabIndex={0}
                onClick={() => openDetails(launch.id)}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return

                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    openDetails(launch.id)
                  }
                }}
              >
                <td>
                  <Link
                    to={`/launch/${launch.id}`}
                    className="mission-link"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {launch.name}
                  </Link>
                </td>
                <td>{launch.agency}</td>
                <td>{launch.rocket}</td>
                <td>{launch.pad}</td>
                <td>
                  <span
                    className={`badge badge--${getStatusTone(launch.status)}`}
                  >
                    {launch.status}
                  </span>
                </td>
                <td>{formatLaunchDate(launch.net)}</td>
                <td className="favorite-col">
                  <FavoriteToggle launchId={launch.id} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
