import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Guards admin routes only
export default function ProtectedRoute() {
  const { user } = useAuth()
  if (!user || user.role !== 'platform_admin') return <Navigate to="/login" replace />
  return <Outlet />
}
