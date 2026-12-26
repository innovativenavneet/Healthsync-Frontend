import { useMemo, useState } from 'react'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import { getConsultationPatientId } from '../../consultation'

export interface AllPatientFilters {
  date: string
  disease: string
  appointment: string
}

const EMPTY_FILTERS: AllPatientFilters = { date: '', disease: 'all', appointment: 'all' }

function sameDay(value: string | undefined, date: string) {
  if (!value || !date) return false
  const parsed = new Date(value)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date
}

export function useAllPatientsController(
  patients: PatientRecord[],
  consultations: ConsultationRecord[],
) {
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState(EMPTY_FILTERS)
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  const diseases = useMemo(() => {
    const values = patients.flatMap((patient) =>
      patient.medicalHistory?.map((entry) => entry.condition).filter(Boolean) || [],
    )
    return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b))
  }, [patients])

  const filtered = useMemo(() => {
    const searchText = search.trim().toLowerCase()
    const appointmentIds = new Set(
      consultations.map(getConsultationPatientId).filter(Boolean),
    )
    return patients.filter((patient) => {
      const patientText = `${patient.name} ${patient.email} ${patient.phone || ''}`.toLowerCase()
      if (searchText && !patientText.includes(searchText)) return false
      if (filters.disease !== 'all') {
        const conditions = patient.medicalHistory?.map((entry) => entry.condition) || []
        if (!conditions.includes(filters.disease)) return false
      }
      if (filters.appointment === 'with' && !appointmentIds.has(patient._id)) return false
      if (filters.appointment === 'without' && appointmentIds.has(patient._id)) return false
      if (filters.date) {
        const patientDates = [patient.createdAt, patient.updatedAt,
          ...(patient.medicalHistory?.map((entry) => entry.date).filter(Boolean) || [])]
        const consultationDates = consultations
          .filter((item) => getConsultationPatientId(item) === patient._id)
          .flatMap((item) => [item.checkedInAt, item.createdAt, item.updatedAt])
        if (![...patientDates, ...consultationDates].some((value) => sameDay(value, filters.date))) return false
      }
      return true
    })
  }, [consultations, filters, patients, search])

  return {
    search, setSearch, draft, setDraft, filters, filtered, diseases,
    applyFilters: () => setFilters(draft),
    clearFilters: () => { setDraft(EMPTY_FILTERS); setFilters(EMPTY_FILTERS) },
  }
}
