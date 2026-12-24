import { useDispatch, useSelector } from 'react-redux'
import ChartTypeSwitch from '../components/ChartTypeSwitch.jsx'
import LaunchChart from '../components/LaunchChart.jsx'
import QueryState from '../components/QueryState.jsx'
import { selectChartType } from '../store/selectors.js'
import { setChartType } from '../store/chartSlice.js'
import { getLaunchesByAgency } from '../utils/stats.js'

export default function AgencyChart({ launches, isLoading, hasError }) {
  const dispatch = useDispatch()
  const chartType = useSelector(selectChartType)
  const chartData = getLaunchesByAgency(launches)

  return (
    <section className="card chart-card">
      <div className="card__head">
        <h3 className="card__title">Запуски по агенціях</h3>
        <ChartTypeSwitch
          value={chartType}
          onChange={(nextType) => dispatch(setChartType(nextType))}
        />
      </div>

      {isLoading && (
        <QueryState variant="loading" message="Завантаження графіка…" />
      )}

      {!isLoading && hasError && (
        <p className="state state--error">Дані для графіка недоступні.</p>
      )}

      {!isLoading && !hasError && (
        <LaunchChart data={chartData} type={chartType} />
      )}
    </section>
  )
}
