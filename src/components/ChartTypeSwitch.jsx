import { ToggleButton, ToggleButtonGroup } from '@mui/material'
import { CHART_TYPES } from '../constants/chartTypes.js'

export default function ChartTypeSwitch({ value, onChange }) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      size="small"
      aria-label="Тип графіка"
      onChange={(_, nextValue) => {
        if (nextValue) onChange(nextValue)
      }}
    >
      {CHART_TYPES.map((option) => (
        <ToggleButton key={option.value} value={option.value}>
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
