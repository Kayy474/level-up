import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import DashboardPage from './modules/dashboard/DashboardPage'

const pages = ['goals', 'knowledge', 'journal', 'habits', 'settings']

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          {pages.map((page) => (
            <Route
              key={page}
              path={page}
              element={<h1 className="text-2xl font-bold capitalize">{page}</h1>}
            />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}