import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ROUTE_PATHS } from '../constants'
import { useAuth } from '../features/auth'
import type { UserRole } from '../shared/types'

export function PublicRoute() {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.home} replace />
  }
  //If unauthenticated, <Outlet /> renders the nested login route.
  return <Outlet />
}

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTE_PATHS.login}
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}

interface RoleRouteProps {
  allowedRoles: UserRole[]
}

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { role } = useAuth()
  const normalizedRole = (role || '').toLowerCase() as UserRole

  if (!normalizedRole || !allowedRoles.includes(normalizedRole)) {
    return <Navigate to={ROUTE_PATHS.unauthorized} replace />
  }

  return <Outlet />
}
