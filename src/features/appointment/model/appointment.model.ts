import { APP_TEXT, APPOINTMENT_TEXT } from '../../../constants'
import type { ConsultationRecord } from '../../../shared/types'
import { getConsultationPatient, isConsultationCompleted } from '../../consultation'

export interface TaskItem {
  id: string
  title: string
  time: string
  completed: boolean
}

export function getConsultationTimestamp(c: ConsultationRecord): string | undefined {
  return c.checkedInAt || c.createdAt || c.updatedAt
}

export function isSameLocalDay(value?: string, refDate: Date = new Date()): boolean {
  if (!value) return false
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return false
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth() &&
    d.getDate() === refDate.getDate()
  )
}

export function formatConsultationTime(value?: string): string {
  if (!value) return APP_TEXT.notAvailable
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return APP_TEXT.notAvailable
  if (isSameLocalDay(value)) {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  }
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

export function countTodayConsultations(consultations: ConsultationRecord[]): number {
  const today = new Date()
  return consultations.filter((c) => isSameLocalDay(getConsultationTimestamp(c), today)).length
}

export function sortConsultationsByRecent(consultations: ConsultationRecord[]): ConsultationRecord[] {
  return [...consultations].sort((a, b) => {
    const aTime = new Date(getConsultationTimestamp(a) || 0).getTime()
    const bTime = new Date(getConsultationTimestamp(b) || 0).getTime()
    return bTime - aTime
  })
}

export function getUpcomingConsultations(
  consultations: ConsultationRecord[],
  limit = 3,
): ConsultationRecord[] {
  const active = sortConsultationsByRecent(
    consultations.filter((c) => !isConsultationCompleted(c.status)),
  )
  const completed = sortConsultationsByRecent(
    consultations.filter((c) => isConsultationCompleted(c.status)),
  )
  return [...active, ...completed].slice(0, limit)
}

export function getConsultationDisplayTitle(
  c: ConsultationRecord,
  isPatientRole = false,
): string {
  if (isPatientRole) {
    return c.diagnosis || c.symptoms || APPOINTMENT_TEXT.completedVisitLabel
  }
  const patientName = getConsultationPatient(c)?.name || APPOINTMENT_TEXT.fallbackPatientName
  return `${APPOINTMENT_TEXT.consultationWithPrefix} ${patientName}`
}

export function mapConsultationsToTasks(
  consultations: ConsultationRecord[],
  isPatientRole = false,
  limit = 3,
): TaskItem[] {
  const todayItems = sortConsultationsByRecent(
    consultations.filter((c) => isSameLocalDay(getConsultationTimestamp(c))),
  )
  const source =
    todayItems.length > 0
      ? todayItems
      : sortConsultationsByRecent(
          consultations.filter((c) => !isConsultationCompleted(c.status)),
        )

  return source.slice(0, limit).map((c) => ({
    id: c._id,
    title: getConsultationDisplayTitle(c, isPatientRole),
    time: formatConsultationTime(getConsultationTimestamp(c)),
    completed: isConsultationCompleted(c.status),
  }))
}
