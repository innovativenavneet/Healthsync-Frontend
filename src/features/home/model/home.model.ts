import { APP_TEXT } from '../../../constants'
import type { AuthUser } from '../../../shared/types'

export function formatGreetingName(user: AuthUser | null, role: string | null): string {
  const raw =
    user?.name?.trim() ||
    (user?.email ? user.email.split('@')[0] : '') ||
    APP_TEXT.defaultUserName
  const normalizedRole = (role || '').toLowerCase()
  return normalizedRole === 'doctor' && !/^dr\.?\s/i.test(raw)
    ? `${APP_TEXT.doctorPrefix} ${raw}`
    : raw
}

export function formatRoleLabel(role: string | null): string {
  const normalized = (role || '').toLowerCase()
  return normalized
    ? normalized.charAt(0).toUpperCase() + normalized.slice(1)
    : APP_TEXT.defaultUserName
}
