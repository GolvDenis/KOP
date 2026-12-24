import { CHART_TYPES } from '../constants/chartTypes.js'

export default function ChartTypeSwitch({ value, onChange }) {
  return (
    <div
      className="segmented chart-switch"
      role="group"
      aria-label="Тип графіка"
    >
      {CHART_TYPES.map((option) => {
        const isActive = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            className={`seg ${isActive ? 'seg--active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
