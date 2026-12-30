import { useTheme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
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

function formatAgencyTick(value) {
  return value.length > 16 ? `${value.slice(0, 15)}…` : value
}

export default function LaunchChart({ data, type = 'bar' }) {
  const theme = useTheme()

  if (data.length === 0) {
    return (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ py: 3, textAlign: 'center' }}
      >
        Немає даних для графіка.
      </Typography>
    )
  }

  const commonProps = {
    data,
    margin: { top: 8, right: 16, bottom: 76, left: 0 },
  }

  const axisTick = {
    fill: theme.palette.text.secondary,
    fontSize: theme.typography.caption.fontSize,
  }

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

  const grid = (
    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
  )

  const tooltip = (
    <Tooltip
      labelFormatter={(label) => label}
      formatter={(value) => [value, 'Запусків']}
      contentStyle={{
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: theme.shape.borderRadius,
        color: theme.palette.text.primary,
      }}
      labelStyle={{ color: theme.palette.text.primary }}
      itemStyle={{ color: theme.palette.text.primary }}
    />
  )

  return (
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
            stroke={theme.palette.primary.main}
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
            fill={theme.palette.primary.main}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      )}
    </ResponsiveContainer>
  )
}
