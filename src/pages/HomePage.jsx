import { Box } from '@mui/material'
import Counter from '../components/Counter.jsx'
import Toggle from '../components/Toggle.jsx'
import Dashboard from '../containers/Dashboard.jsx'

export default function HomePage() {
  return (
    <>
      <Dashboard />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
          gap: 2.5,
        }}
      >
        <Counter />
        <Toggle altitudeKm={408} />
      </Box>
    </>
  )
}
