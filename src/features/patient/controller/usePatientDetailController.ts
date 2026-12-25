import { useEffect, useState, type FormEvent } from 'react'
import { PATIENT_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'
import type { PatientRecord } from '../../../shared/types'

export function usePatientDetailController(
  open: boolean,
  patientId: string | null,
  initialPatient: PatientRecord | null | undefined,
  onUpdated: () => void,
) {
  const [patient, setPatient] = useState<PatientRecord | null>(initialPatient || null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [editName, setEditName] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editRepEmail, setEditRepEmail] = useState('')
  const [editStatus, setEditStatus] = useState('active')
  const [savingUpdate, setSavingUpdate] = useState(false)

  const [condition, setCondition] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [treatment, setTreatment] = useState('')
  const [prescription, setPrescription] = useState('')
  const [historyDate, setHistoryDate] = useState(() => new Date().toISOString().slice(0, 16))
  const [savingHistory, setSavingHistory] = useState(false)

  const syncFields = (data: PatientRecord) => {
    setPatient(data)
    setEditName(data.name || '')
    setEditPhone(data.phone || '')
    setEditEmail(data.email || '')
    setEditRepEmail(data.representativeEmail || '')
    setEditStatus(data.status || 'active')
  }

  useEffect(() => {
    if (!open || !patientId) return
    let active = true
    setLoading(true)
    setError(null)
    setNotice(null)
    if (initialPatient) syncFields(initialPatient)

    patientsApi
      .getById(patientId)
      .then((data) => { if (active) syncFields(data) })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : PATIENT_TEXT.detailLoadError)
      })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [open, patientId, initialPatient])

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault()
    if (!patientId) return
    setSavingUpdate(true)
    setError(null)
    setNotice(null)
    try {
      await patientsApi.update(patientId, {
        name: editName.trim(),
        phone: editPhone.trim() || undefined,
        email: editEmail.trim() || undefined,
        representativeEmail: editRepEmail.trim() || undefined,
        status: editStatus,
      })
      syncFields(await patientsApi.getById(patientId))
      setNotice(PATIENT_TEXT.updateSuccess)
      onUpdated()
    } catch (err) {
      setError(err instanceof Error ? err.message : PATIENT_TEXT.updateError)
    } finally {
      setSavingUpdate(false)
    }
  }

  const handleAddHistory = async (e: FormEvent) => {
    e.preventDefault()
    if (!patientId) return
    setSavingHistory(true)
    setError(null)
    setNotice(null)
    try {
      const isoDate = historyDate ? new Date(historyDate).toISOString() : undefined
      await patientsApi.addMedicalHistory(patientId, {
        condition: condition.trim(),
        diagnosis: diagnosis.trim(),
        treatment: treatment.trim() || undefined,
        prescription: prescription.trim() || undefined,
        date: isoDate,
      })
      setCondition('')
      setDiagnosis('')
      setTreatment('')
      setPrescription('')
      syncFields(await patientsApi.getById(patientId))
      setNotice(PATIENT_TEXT.addHistorySuccess)
      onUpdated()
    } catch (err) {
      setError(err instanceof Error ? err.message : PATIENT_TEXT.addHistoryError)
    } finally {
      setSavingHistory(false)
    }
  }

  return {
    patient, loading, error, notice,
    editName, editPhone, editEmail, editRepEmail, editStatus, savingUpdate,
    condition, diagnosis, treatment, prescription, historyDate, savingHistory,
    setEditName, setEditPhone, setEditEmail, setEditRepEmail, setEditStatus,
    setCondition, setDiagnosis, setTreatment, setPrescription, setHistoryDate,
    handleUpdate, handleAddHistory,
  }
}
