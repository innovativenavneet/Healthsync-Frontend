import type { AuthUser } from '../../../shared/types'

export type AuthTab = 'login' | 'signup' | 'google'

export const SCRIBE_DEMO_TEMPS = [102, 101.2, 100.4, 99.3, 98.6] as const

export function decodeJwtPayload(token?: string): AuthUser | null {
  if (!token) return null
  try {
    const parts = token.split('.')
    if (parts.length < 2) return null
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    const payload = JSON.parse(window.atob(padded)) as Record<string, unknown>
    return {
      id:
        typeof payload.id === 'string'
          ? payload.id
          : typeof payload.userId === 'string'
            ? payload.userId
            : typeof payload.sub === 'string'
              ? payload.sub
              : undefined,
      name: typeof payload.name === 'string' ? payload.name : undefined,
      email: typeof payload.email === 'string' ? payload.email : undefined,
      role: typeof payload.role === 'string' ? payload.role : undefined,
    }
  } catch {
    return null
  }
}

export function mergeAuthUser(
  token: string | undefined,
  apiUser?: AuthUser,
  fallback?: Partial<AuthUser>,
): AuthUser {
  const decoded = decodeJwtPayload(token)
  return {
    id: apiUser?.id || decoded?.id || fallback?.id,
    name: apiUser?.name || decoded?.name || fallback?.name,
    email: apiUser?.email || decoded?.email || fallback?.email,
    role: apiUser?.role || decoded?.role || fallback?.role,
  }
}
