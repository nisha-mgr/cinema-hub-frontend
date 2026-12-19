
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()

  // Wait until Django session verification finishes.
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center text-muted">
        <div className="text-center">
          <div className="mb-3 text-lg font-semibold">
            CinemaHUB
          </div>

          <p className="text-sm">
            Verifying administrator session...
          </p>
        </div>
      </div>
    )
  }

  // Redirect unauthenticated users to login.
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Allow verified administrators.
  return <Outlet />
}
