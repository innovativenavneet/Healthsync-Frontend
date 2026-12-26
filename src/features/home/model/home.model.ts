import { APP_TEXT, HOME_TEXT } from '../../../constants'
import type { AuthUser, TranscriptionRecord } from '../../../shared/types'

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

export function getTimeGreeting(date: Date = new Date()): string {
  const hour = date.getHours()
  if (hour >= 5 && hour < 12) return HOME_TEXT.greetingMorning
  if (hour >= 12 && hour < 17) return HOME_TEXT.greetingAfternoon
  if (hour >= 17 && hour < 21) return HOME_TEXT.greetingEvening
  return HOME_TEXT.greetingNight
}

export function formatRoleLabel(role: string | null): string {
  const normalized = (role || '').toLowerCase()
  return normalized
    ? normalized.charAt(0).toUpperCase() + normalized.slice(1)
    : APP_TEXT.defaultUserName
}

export function formatMetricValue(value: number | null): number | string {
  return value === null ? HOME_TEXT.metricUnavailable : value
}

export function countPendingTranscriptions(list: TranscriptionRecord[]): number {
  return list.filter(
    (item) => (item.status || 'completed').toLowerCase() !== 'completed',
  ).length
}
