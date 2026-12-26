import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { APP_TEXT, APPOINTMENT_TEXT, ROUTE_PATHS, TOAST_DURATION_MS } from '../../../constants'
import { transcribeApi } from '../../../shared/api'
import type { PatientCheckedInEvent, PatientRecord } from '../../../shared/types'
import {
  countTodayConsultations,
  getUpcomingConsultations,
  useTasksController,
} from '../../appointment'
import { useAuth } from '../../auth'
import { useConsultationsController } from '../../consultation'
import {
  useMyPatientRecordController,
  usePatientsController,
  type PatientItem,
} from '../../patient'
import {
  countPendingTranscriptions,
  formatGreetingName,
  formatMetricValue,
  formatRoleLabel,
} from '../model/home.model'

export function useHomeController() {
  const navigate = useNavigate()
  const auth = useAuth()
  const [notice, setNotice] = useState<string | null>(null)
  const [pendingReviewsCount, setPendingReviewsCount] = useState<number | null>(null)
  const [pendingReviewsLoading, setPendingReviewsLoading] = useState(false)
  const [isCreatePatientOpen, setIsCreatePatientOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [emailPatientId, setEmailPatientId] = useState<string | null>(null)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)
  const [transcribePatientId, setTranscribePatientId] = useState<string | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((curr) => (curr === message ? null : curr)),
      TOAST_DURATION_MS,
    )
  }, [])

  const isDoctorOrAdmin = auth.isAuthenticated && !auth.isPatientRole
  const isPatientAuthed = auth.isAuthenticated && auth.isPatientRole

  const handleCheckInEvent = useCallback((event: PatientCheckedInEvent) => {
    showNotice(`${APPOINTMENT_TEXT.checkedInToast} ${event.patient?.name || ''}`)
  }, [showNotice])

  const patientsCtrl = usePatientsController(isDoctorOrAdmin, showNotice)
  const consultCtrl = useConsultationsController(isDoctorOrAdmin, handleCheckInEvent)
  const myRecordCtrl = useMyPatientRecordController(isPatientAuthed)

  const consultations = isPatientAuthed ? myRecordCtrl.consultations : consultCtrl.consultations
  const consultationsLoading = isPatientAuthed ? myRecordCtrl.loading : consultCtrl.loading
  const consultationsReady = isPatientAuthed
    ? !myRecordCtrl.loading && !myRecordCtrl.error
    : isDoctorOrAdmin && !consultCtrl.loading && !consultCtrl.error

  const { tasks, toggleTask } = useTasksController(consultations, auth.isPatientRole)
  const upcomingConsultations = useMemo(() => getUpcomingConsultations(consultations, 3), [consultations])

  const loadTranscriptionsCount = useCallback(async () => {
    if (!auth.isAuthenticated) { setPendingReviewsCount(null); return }
    setPendingReviewsLoading(true)
    try {
      const res = await transcribeApi.getAll()
      setPendingReviewsCount(countPendingTranscriptions(res.transcriptions || []))
    } catch {
      setPendingReviewsCount(null)
    } finally {
      setPendingReviewsLoading(false)
    }
  }, [auth.isAuthenticated])

  useEffect(() => {
    void loadTranscriptionsCount()
  }, [loadTranscriptionsCount])

  const requireDoctorOrAdmin = useCallback((action: () => void) => {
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
  }, [auth, showNotice])

  const openTranscribeModal = (patientId: string | null = null) =>
    requireDoctorOrAdmin(() => { setTranscribePatientId(patientId); setIsTranscribeOpen(true) })

  const openEmailModal = (patientId: string | null = null) =>
    requireDoctorOrAdmin(() => { setEmailPatientId(patientId); setIsEmailOpen(true) })

  const handleViewPatientDetails = (patient: PatientItem) => {
    if (!auth.isAuthenticated || !patient.raw) {
      auth.openAuthModal()
      showNotice(APP_TEXT.signInToViewPatientNotice)
      return
    }
    requireDoctorOrAdmin(() => setSelectedPatient(patient.raw!))
  }

  const handleOpenConsultation = (consultationId: string) => {
    if (auth.isPatientRole) { navigate(ROUTE_PATHS.profile); return }
    navigate(ROUTE_PATHS.consultationPath(consultationId))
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
    consultations,
    upcomingConsultations,
    consultationsLoading,
    appointmentsCountValue: formatMetricValue(
      consultationsReady ? countTodayConsultations(consultations) : null,
    ),
    totalPatientsValue: formatMetricValue(
      patientsCtrl.livePatients !== null ? patientsCtrl.livePatients.length : null,
    ),
    pendingReviewsValue: formatMetricValue(pendingReviewsCount),
    pendingReviewsLoading,
    isCreatePatientOpen, setIsCreatePatientOpen,
    selectedPatient, setSelectedPatient,
    isEmailOpen, setIsEmailOpen, emailPatientId,
    isTranscribeOpen, setIsTranscribeOpen, transcribePatientId,
    requireDoctorOrAdmin, openTranscribeModal, openEmailModal,
    handleViewPatientDetails, handleOpenConsultation,
    loadTranscriptionsCount,
    loadConsultations: consultCtrl.loadConsultations,
  }
}
