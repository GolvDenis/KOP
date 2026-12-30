import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Card from '../components/ui/atoms/Card.jsx'
import FiltersForm from '../components/ui/organisms/FiltersForm.jsx'
import QueryState from '../components/ui/molecules/QueryState.jsx'
import KpiRow from '../components/KpiRow.jsx'
import MissionsTable from '../components/ui/organisms/MissionsTable.jsx'
import AgencyChart from './AgencyChart.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import { useLaunches } from '../hooks/useLaunches.js'
import { useSortedLaunches } from '../hooks/useSortedLaunches.js'
import { resetFilters, setFilter } from '../store/filtersSlice.js'
import { selectFilters } from '../store/selectors.js'
import { getNearestLaunch } from '../utils/launches.js'

export default function Dashboard() {
  const dispatch = useDispatch()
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
        filters={filters}
        agencyOptions={agencyOptions}
        isRefreshing={isRefreshing}
        onChange={(name, value) => dispatch(setFilter({ name, value }))}
        onReset={() => dispatch(resetFilters())}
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

      <Card title="Місії">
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
      </Card>
    </>
  )
}
