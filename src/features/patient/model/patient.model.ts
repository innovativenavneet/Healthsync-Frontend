import { APP_TEXT } from '../../../constants'
import type { PatientRecord } from '../../../shared/types'

export interface PatientItem {
  id: string
  name: string
  age: string
  gender: string
  condition: string
  raw?: PatientRecord
}

export function computePatientAge(record?: Pick<PatientRecord, 'age' | 'dateOfBirth'>): string {
  if (!record) return APP_TEXT.notAvailable
  if (typeof record.age === 'number' && record.age >= 0) return `${record.age} Yrs`
  if (!record.dateOfBirth) return APP_TEXT.notAvailable
  const dob = new Date(record.dateOfBirth)
  if (Number.isNaN(dob.getTime())) return APP_TEXT.notAvailable
  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const monthDiff = now.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) age -= 1
  return age >= 0 ? `${age} Yrs` : APP_TEXT.notAvailable
}

export function getPatientInitials(name?: string): string {
  if (!name) return 'PT'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function formatPatientDate(value?: string): string {
  if (!value) return APP_TEXT.notAvailable
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return APP_TEXT.notAvailable
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function getPatientStatusClass(status?: string): string {
  const s = (status || 'active').toLowerCase()
  if (s === 'active') return 'hs-pill-active'
  if (s === 'discharged') return 'hs-pill-scheduled'
  if (s === 'inactive') return 'hs-pill-warning'
  return 'hs-pill-neutral'
}

function capitalize(value?: string): string {
  if (!value) return APP_TEXT.unknownLabel
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function mapPatientRecordToItem(record: PatientRecord): PatientItem {
  const latestHistory =
    record.medicalHistory && record.medicalHistory.length > 0
      ? record.medicalHistory[record.medicalHistory.length - 1]
      : undefined
  return {
    id: record._id,
    name: record.name,
    age: computePatientAge(record),
    gender: capitalize(record.gender),
    condition: latestHistory?.condition || record.status || record.email,
    raw: record,
  }
}

export interface CreatePatientFormState {
  name: string
  email: string
  representativeEmail: string
  phone: string
  age: string
  dateOfBirth: string
  gender: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  emergencyName: string
  emergencyPhone: string
  emergencyRelationship: string
}

export const INITIAL_CREATE_PATIENT_FORM: CreatePatientFormState = {
  name: '',
  email: '',
  representativeEmail: '',
  phone: '',
  age: '',
  dateOfBirth: '',
  gender: 'male',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelationship: '',
}
