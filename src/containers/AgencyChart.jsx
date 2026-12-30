import { Stack } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import Card from '../components/ui/atoms/Card.jsx'
import ChartTypeSwitch from '../components/ChartTypeSwitch.jsx'
import LaunchChart from '../components/LaunchChart.jsx'
import QueryState from '../components/ui/molecules/QueryState.jsx'
import { selectChartType } from '../store/selectors.js'
import { setChartType } from '../store/chartSlice.js'
import { getLaunchesByAgency } from '../utils/stats.js'

export default function AgencyChart({ launches, isLoading, hasError }) {
  const dispatch = useDispatch()
  const chartType = useSelector(selectChartType)
  const chartData = getLaunchesByAgency(launches)

  return (
    <Card
      title="Запуски по агенціях"
      actions={
        <ChartTypeSwitch
          value={chartType}
          onChange={(nextType) => dispatch(setChartType(nextType))}
        />
      }
    >
      {isLoading && (
        <QueryState variant="loading" message="Завантаження графіка…" />
      )}

      {!isLoading && hasError && (
        <QueryState
          variant="error"
          message="Дані для графіка недоступні."
        />
      )}

      {!isLoading && !hasError && (
        <Stack sx={{ minWidth: 0 }}>
          <LaunchChart data={chartData} type={chartType} />
        </Stack>
      )}
    </Card>
  )
}
