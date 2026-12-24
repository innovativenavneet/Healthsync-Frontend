import { useCallback, useEffect, useState } from 'react'
import { APP_TEXT, HOME_TEXT, TOAST_DURATION_MS } from '../../../constants'
import { transcribeApi } from '../../../shared/api'
import type { PatientRecord } from '../../../shared/types'
import { useTasksController } from '../../appointment'
import { useAuth } from '../../auth'
import { usePatientsController, type PatientItem } from '../../patient'
import { formatGreetingName, formatRoleLabel } from '../model/home.model'

export function useHomeController() {
  const auth = useAuth()
  const { tasks, toggleTask } = useTasksController()
  const [notice, setNotice] = useState<string | null>(null)
  const [pendingReviewsCount, setPendingReviewsCount] = useState<number | null>(null)

  const [isCreatePatientOpen, setIsCreatePatientOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [emailPatientId, setEmailPatientId] = useState<string | null>(null)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)
  const [transcribePatientId, setTranscribePatientId] = useState<string | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((current) => (current === message ? null : current)),
      TOAST_DURATION_MS,
    )
  }, [])

  const patientsEnabled = auth.isAuthenticated && !auth.isPatientRole
  const patientsCtrl = usePatientsController(patientsEnabled, showNotice)

  const loadTranscriptionsCount = useCallback(async () => {
    if (!patientsEnabled) {
      setPendingReviewsCount(null)
      return
    }
    try {
      const res = await transcribeApi.getAll()
      const list = res.transcriptions || []
      const pending = list.filter(
        (item) => (item.status || '').toLowerCase() !== 'completed',
      ).length
      setPendingReviewsCount(pending > 0 ? pending : list.length)
    } catch {
      // Preserve fallback count if endpoint is unavailable
    }
  }, [patientsEnabled])

  useEffect(() => {
    void loadTranscriptionsCount()
  }, [loadTranscriptionsCount])

  const requireDoctorOrAdmin = useCallback(
    (action: () => void) => {
      if (!auth.isAuthenticated) {
        auth.openAuthModal()
        showNotice(APP_TEXT.signInRequiredNotice)
        return
      }
      if (auth.isPatientRole) {
        showNotice(APP_TEXT.doctorOnlyNotice)
        return
      }
      action()
    },
    [auth, showNotice],
  )

  const openTranscribeModal = (patientId: string | null = null) => {
    requireDoctorOrAdmin(() => {
      setTranscribePatientId(patientId)
      setIsTranscribeOpen(true)
    })
  }

  const openEmailModal = (patientId: string | null = null) => {
    requireDoctorOrAdmin(() => {
      setEmailPatientId(patientId)
      setIsEmailOpen(true)
    })
  }

  const handleViewPatientDetails = (patient: PatientItem) => {
    if (!auth.isAuthenticated || !patient.raw) {
      auth.openAuthModal()
      showNotice(APP_TEXT.signInToViewPatientNotice)
      return
    }
    requireDoctorOrAdmin(() => setSelectedPatient(patient.raw!))
  }

  return {
    auth,
    tasks,
    toggleTask,
    notice,
    showNotice,
    greetingName: formatGreetingName(auth.user, auth.role),
    roleLabel: formatRoleLabel(auth.role),
    patientsCtrl,
    totalPatientsValue:
      patientsCtrl.livePatients !== null
        ? patientsCtrl.livePatients.length
        : HOME_TEXT.defaultTotalPatientsCount,
    pendingReviewsValue:
      pendingReviewsCount !== null
        ? pendingReviewsCount
        : HOME_TEXT.defaultPendingReviewsCount,
    isCreatePatientOpen,
    setIsCreatePatientOpen,
    selectedPatient,
    setSelectedPatient,
    isEmailOpen,
    setIsEmailOpen,
    emailPatientId,
    isTranscribeOpen,
    setIsTranscribeOpen,
    transcribePatientId,
    requireDoctorOrAdmin,
    openTranscribeModal,
    openEmailModal,
    handleViewPatientDetails,
    loadTranscriptionsCount,
  }
}
