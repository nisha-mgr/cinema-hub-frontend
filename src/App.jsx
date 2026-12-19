import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/AdminLayout'
import Login from './pages/Login'
import Dashboard from './pages/admin/Dashboard'
import CinemaPartners from './pages/admin/CinemaPartners'
import ComingSoon from './pages/admin/ComingSoon'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Everything inside needs a logged-in admin */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cinemas" element={<CinemaPartners />} />
          <Route path="movies" element={<ComingSoon title="Global Movie Catalog" />} />
          <Route path="financials" element={<ComingSoon title="Financials & Payouts" />} />
          <Route path="users" element={<ComingSoon title="User Management" />} />
          <Route path="compliance" element={<ComingSoon title="Compliance & Verifications" />} />
          <Route path="settings" element={<ComingSoon title="System Health & Settings" />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}