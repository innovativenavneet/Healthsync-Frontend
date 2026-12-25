import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ROLE_ALLOWED_ROUTES, ROUTE_PATHS } from '../constants'
import { AppointmentView } from '../features/appointment'
import { LoginView, VerifyEmailView } from '../features/auth'
import { ChatView } from '../features/chat'
import { ConsultationSessionView } from '../features/consultation'
import { DashboardView } from '../features/dashboard'
import { HomeView } from '../features/home'
import { ProfileView } from '../features/profile'
import { NotFoundView, UnauthorizedView } from './RouteFallbacks'
import { ProtectedRoute, PublicRoute, RoleRoute } from './RouteGuards'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path={ROUTE_PATHS.login} element={<LoginView />} />
        </Route>

        {/* Open Route (works signed-in or signed-out for email token links) */}
        <Route path={ROUTE_PATHS.verifyEmail} element={<VerifyEmailView />} />

        {/* Protected Routes (Authenticated Users) */}
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTE_PATHS.root} element={<Navigate to={ROUTE_PATHS.home} replace />} />
          <Route path={ROUTE_PATHS.unauthorized} element={<UnauthorizedView />} />

          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.home} />}>
            <Route path={ROUTE_PATHS.home} element={<HomeView />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.appointments} />}>
            <Route path={ROUTE_PATHS.appointments} element={<AppointmentView />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.profile} />}>
            <Route path={ROUTE_PATHS.profile} element={<ProfileView />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.chat} />}>
            <Route path={ROUTE_PATHS.chat} element={<ChatView />} />
          </Route>

          {/* Doctor & Admin Only Routes */}
          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.dashboard} />}>
            <Route path={ROUTE_PATHS.dashboard} element={<DashboardView />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={ROLE_ALLOWED_ROUTES.consultations} />}>
            <Route path={ROUTE_PATHS.consultationDetail} element={<ConsultationSessionView />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path={ROUTE_PATHS.notFound} element={<NotFoundView />} />
      </Routes>
    </BrowserRouter>
  )
}
