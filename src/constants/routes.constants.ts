import type { UserRole } from '../shared/types'

export const ROUTE_PATHS = {
  root: '/',
  login: '/login',
  home: '/home',
  dashboard: '/dashboard',
  appointments: '/appointments',
  chat: '/chat',
  unauthorized: '/unauthorized',
  notFound: '*',
} as const

export const ROLE_ALLOWED_ROUTES: Record<string, UserRole[]> = {
  home: ['doctor', 'patient', 'admin'],
  dashboard: ['doctor', 'admin'],
  appointments: ['doctor', 'patient', 'admin'],
  chat: ['doctor', 'patient', 'admin'],
}

export const ROUTE_TEXT = {
  unauthorizedTitle: 'Access Restricted',
  unauthorizedDescription:
    'Your current role does not have permission to view this page. Contact an administrator if you need access.',
  goHomeLabel: 'Go to Home',
  goLoginLabel: 'Back to Sign In',
  notFoundTitle: 'Page Not Found',
  notFoundDescription:
    'The page you are looking for does not exist or has been moved.',
} as const
