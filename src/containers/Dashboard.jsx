import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import FiltersForm from '../components/FiltersForm.jsx'
import KpiRow from '../components/KpiRow.jsx'
import MissionsTable from '../components/MissionsTable.jsx'
import QueryState from '../components/QueryState.jsx'
import AgencyChart from './AgencyChart.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { useLaunches } from '../hooks/useLaunches.js'
import { useSortedLaunches } from '../hooks/useSortedLaunches.js'
import { selectFilters } from '../store/selectors.js'
import { getNearestLaunch } from '../utils/launches.js'

export default function Dashboard() {
  const filters = useSelector(selectFilters)
  const filtersKey = JSON.stringify(filters)
  const debouncedKey = useDebounce(filtersKey, 400)
  const queryFilters = useMemo(() => JSON.parse(debouncedKey), [debouncedKey])

  const {
    launches,
    totalCount,
    agencyOptions,
    loading,
    error,
    retry,
  } = useLaunches(queryFilters)
  const { sortedLaunches, sortKey, sortDirection, toggleSort } =
    useSortedLaunches(launches)

  const nearest = getNearestLaunch(launches)
  const isEmpty = !loading && !error && launches.length === 0
  const isInitialLoading = loading && launches.length === 0
  const isRefreshing = loading && launches.length > 0

  return (
    <>
      <FiltersForm
        agencyOptions={agencyOptions}
        isRefreshing={isRefreshing}
      />

      <KpiRow
        nearest={nearest}
        totalCount={totalCount}
        isLoading={isInitialLoading}
        hasError={Boolean(error)}
      />

      <AgencyChart
        launches={launches}
        isLoading={isInitialLoading}
        hasError={Boolean(error)}
      />

      <section className="card">
        <h3 className="card__title">Місії</h3>

        {isInitialLoading && <QueryState variant="loading" />}

        {!loading && error && (
          <QueryState variant="error" message={error} onRetry={retry} />
        )}

        {isEmpty && <QueryState variant="empty" />}

        {!error && launches.length > 0 && (
          <MissionsTable
            launches={sortedLaunches}
            totalCount={totalCount}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={toggleSort}
          />
        )}
      </section>
    </>
  )
}
