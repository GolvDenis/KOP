import Counter from '../components/Counter.jsx'
import Toggle from '../components/Toggle.jsx'
import Dashboard from '../containers/Dashboard.jsx'

export default function HomePage() {
  return (
    <>
      <Dashboard />

      <div className="widgets-row">
        <Counter />
        <Toggle altitudeKm={408} />
      </div>
    </>
  )
}
