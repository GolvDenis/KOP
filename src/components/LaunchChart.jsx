import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const CHART_HEIGHT = 320
const ACCENT_COLOR = '#4f8cff'
const GRID_COLOR = 'rgba(139, 147, 173, 0.25)'

function formatAgencyTick(value) {
  return value.length > 16 ? `${value.slice(0, 15)}…` : value
}

export default function LaunchChart({ data, type = 'bar' }) {
  if (data.length === 0) {
    return <p className="state">Немає даних для графіка.</p>
  }

  const commonProps = {
    data,
    margin: { top: 8, right: 16, bottom: 76, left: 0 },
  }

  const axisTick = { fill: 'currentColor', fontSize: 12 }

  const xAxis = (
    <XAxis
      dataKey="agency"
      interval={0}
      angle={-25}
      textAnchor="end"
      height={76}
      tick={axisTick}
      tickFormatter={formatAgencyTick}
    />
  )

  const yAxis = <YAxis allowDecimals={false} tick={axisTick} />

  const grid = <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />

  const tooltip = (
    <Tooltip
      labelFormatter={(label) => label}
      formatter={(value) => [value, 'Запусків']}
      contentStyle={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        color: 'var(--text)',
      }}
      labelStyle={{ color: 'var(--text)' }}
      itemStyle={{ color: 'var(--text)' }}
    />
  )

  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        {type === 'line' ? (
          <LineChart {...commonProps}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Line
              type="monotone"
              dataKey="count"
              name="Запуски по агенціях"
              stroke={ACCENT_COLOR}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        ) : (
          <BarChart {...commonProps}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Bar
              dataKey="count"
              name="Запуски по агенціях"
              fill={ACCENT_COLOR}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
