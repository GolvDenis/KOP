import { BrowserRouter, Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout.jsx'
import ThemeRoot from './components/ThemeRoot.jsx'
import HomePage from './pages/HomePage.jsx'
import LaunchDetailsPage from './pages/LaunchDetailsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeRoot>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/launch/:id" element={<LaunchDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ThemeRoot>
    </BrowserRouter>
  )
}
