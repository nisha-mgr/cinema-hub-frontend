import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/AdminLayout'
import Login from './pages/Login'
import Dashboard from './pages/admin/Dashboard'
import CinemaPartners from './pages/admin/CinemaPartners'
import ComingSoon from './pages/admin/ComingSoon'

import CinemaRegister from './pages/public/CinemaRegister'
import CustomerRegister from './pages/public/CustomerRegister'
import OwnerPortal from './pages/owner/OwnerPortal'
import CustomerHome from './pages/customer/CustomerHome'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Navigate to="/login" replace />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/register/customer" element={<CustomerRegister />} />
      <Route path="/register/cinema" element={<CinemaRegister />} />
      <Route path="/owner" element={<OwnerPortal />} />
      <Route path="/account" element={<CustomerHome />} />

      {/* Everything inside needs a logged-in admin */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cinemas" element={<CinemaPartners />} />
          <Route
            path="users"
            element={
              <ComingSoon
                title="User Management"
                description="View registered users, manage customer, cinema and platform administrator accounts, and suspend accounts that violate platform policies."
              />
            }
          />
          <Route
            path="movies"
            element={
              <ComingSoon
                title="Movie Catalog"
                description="Add, update and deactivate movies in the centralized catalog, including posters, genres, languages and descriptions."
              />
            }
          />
          <Route
            path="bookings"
            element={
              <ComingSoon
                title="Bookings & Payments"
                description="View bookings across all cinemas, search by booking ID or customer, and monitor booking and payment statuses and reported payment issues."
              />
            }
          />
          <Route
            path="reports"
            element={
              <ComingSoon
                title="Reports & Analytics"
                description="Platform-wide booking statistics, total ticket sales, cinema performance comparison, popular movies and booking trends."
              />
            }
          />
          <Route
            path="settings"
            element={
              <ComingSoon
                title="Platform Management"
                description="Platform-wide settings, system notifications, user complaints and support requests, and promotional campaigns."
              />
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}