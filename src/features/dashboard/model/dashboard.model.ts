import { DASHBOARD_TEXT } from '../../../constants'

export type DashboardActionKey = 'createPatient' | 'sendEmail' | 'transcribe'

export interface DashboardActionCard {
  key: DashboardActionKey
  title: string
  description: string
}

export const DASHBOARD_ACTIONS: DashboardActionCard[] = [
  {
    key: 'createPatient',
    title: DASHBOARD_TEXT.newPatientTitle,
    description: DASHBOARD_TEXT.newPatientDesc,
  },
  {
    key: 'sendEmail',
    title: DASHBOARD_TEXT.sendEmailTitle,
    description: DASHBOARD_TEXT.sendEmailDesc,
  },
  {
    key: 'transcribe',
    title: DASHBOARD_TEXT.transcribeTitle,
    description: DASHBOARD_TEXT.transcribeDesc,
  },
]

export function getWeekBounds(weekOffset = 0): { start: Date; end: Date } {
  const now = new Date()
  const day = now.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday + weekOffset * 7)
  start.setHours(0, 0, 0, 0)
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 5)
  end.setHours(23, 59, 59, 999)
  return { start, end }
}

export function formatWeekRangeLabel(start: Date, end: Date): string {
  const fmt = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' })
  return `${fmt.format(start)} – ${fmt.format(end)} ${end.getFullYear()}`
}

export function getHourColumnIndex(date: Date): number {
  const hour = date.getHours()
  if (hour <= 9) return 0
  if (hour >= 16) return 7
  return hour - 9
}
