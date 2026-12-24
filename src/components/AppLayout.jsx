import { NavLink, Outlet } from 'react-router'
import ActiveFiltersIndicator from './ActiveFiltersIndicator.jsx'
import FavoritesCounter from './FavoritesCounter.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function AppLayout() {
  return (
    <div className="app">
      <header className="header">
        <NavLink to="/" className="header__brand">
          <h1>🚀 Космічні запуски</h1>
        </NavLink>

        <div className="header__actions">
          <ActiveFiltersIndicator />
          <FavoritesCounter />
          <ThemeToggle />
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
