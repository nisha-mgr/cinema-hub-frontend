import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Only logged-in admins can see the pages inside this route.
export default function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-muted">Loading...</div>
  }
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}