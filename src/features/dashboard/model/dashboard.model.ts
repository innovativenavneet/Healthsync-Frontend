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
