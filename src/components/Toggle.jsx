import { ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { useState } from 'react'
import Card from './ui/atoms/Card.jsx'

const KM_TO_MI = 0.621371

export default function Toggle({ altitudeKm = 408 }) {
  const [unit, setUnit] = useState('km')

  const isKm = unit === 'km'
  const value = isKm ? altitudeKm : (altitudeKm * KM_TO_MI).toFixed(1)

  return (
    <Card component="section" title="Одиниці виміру">
      <ToggleButtonGroup
        value={unit}
        exclusive
        fullWidth
        size="small"
        aria-label="Одиниці виміру"
        onChange={(_, nextUnit) => {
          if (nextUnit) setUnit(nextUnit)
        }}
      >
        <ToggleButton value="km">км</ToggleButton>
        <ToggleButton value="mi">милі</ToggleButton>
      </ToggleButtonGroup>

      <Typography variant="body2" color="text.secondary">
        Висота орбіти МКС: {value} {isKm ? 'км' : 'милі'}
      </Typography>
    </Card>
  )
}
