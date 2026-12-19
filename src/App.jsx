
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

      {/* Admin Login */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute />}>

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          {/* Dashboard */}
          <Route
            index
            element={<Dashboard />}
          />

          {/* Cinema Partners */}
          <Route
            path="cinemas"
            element={<CinemaPartners />}
          />

          {/* User Management */}
          <Route
            path="users"
            element={
              <ComingSoon
                title="User Management"
                description="Manage customer, cinema and platform administrator accounts. View registered users and manage account access."
              />
            }
          />

          {/* Global Movie Catalog */}
          <Route
            path="movies"
            element={
              <ComingSoon
                title="Global Movie Catalog"
                description="Manage the centralized movie catalog, including movie posters, genres, languages and descriptions. This feature will be available in a future update."
              />
            }
          />

          {/* Financials and Payouts */}
          <Route
            path="financials"
            element={
              <ComingSoon
                title="Financials & Payouts"
                description="View platform revenue, monitor cinema payouts and manage financial transactions. This feature will be available in a future update."
              />
            }
          />

          {/* Compliance and Verification */}
          <Route
            path="compliance"
            element={
              <ComingSoon
                title="Compliance & Verifications"
                description="Review cinema verification documents, monitor compliance and manage platform verification requirements. This feature will be available in a future update."
              />
            }
          />

          {/* Platform Settings */}
          <Route
            path="settings"
            element={
              <ComingSoon
                title="System Health & Settings"
                description="Manage platform settings, monitor system health and configure platform-wide preferences. This feature will be available in a future update."
              />
            }
          />

          {/* Future Booking Module */}
          <Route
            path="bookings"
            element={
              <ComingSoon
                title="Bookings & Payments"
                description="Monitor platform-wide bookings, ticket sales and payment transactions. This feature will be available in a future update."
              />
            }
          />

          {/* Future Reports Module */}
          <Route
            path="reports"
            element={
              <ComingSoon
                title="Reports & Analytics"
                description="View platform statistics, cinema performance, ticket sales and booking trends. This feature will be available in a future update."
              />
            }
          />

        </Route>
      </Route>

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/admin" replace />}
      />

    </Routes>
  )
}
