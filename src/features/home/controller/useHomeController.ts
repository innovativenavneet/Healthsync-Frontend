import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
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
  getTimeGreeting,
} from '../model/home.model'

export function useHomeController() {
  const navigate = useNavigate()
  const auth = useAuth()
  const [notice, setNotice] = useState<string | null>(null)
  const [isCreatePatientOpen, setIsCreatePatientOpen] = useState(false)
  const [isAllPatientsOpen, setIsAllPatientsOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [emailPatientId, setEmailPatientId] = useState<string | null>(null)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)
  const [transcribePatientId, setTranscribePatientId] = useState<string | null>(null)
  const [greetingText, setGreetingText] = useState(() => getTimeGreeting())

  useEffect(() => {
    const timer = window.setInterval(() => setGreetingText(getTimeGreeting()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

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

  const queryClient = useQueryClient()
  const transcriptionsQuery = useQuery({
    queryKey: ['transcriptions'],
    queryFn: async () => (await transcribeApi.getAll()).transcriptions || [],
    enabled: auth.isAuthenticated,
  })
  const pendingReviewsCount = transcriptionsQuery.data
    ? countPendingTranscriptions(transcriptionsQuery.data)
    : null
  const loadTranscriptionsCount = () =>
    queryClient.invalidateQueries({ queryKey: ['transcriptions'] })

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
    greetingText,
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
    pendingReviewsLoading: transcriptionsQuery.isLoading,
    isCreatePatientOpen, setIsCreatePatientOpen,
    isAllPatientsOpen, setIsAllPatientsOpen,
    selectedPatient, setSelectedPatient,
    isEmailOpen, setIsEmailOpen, emailPatientId,
    isTranscribeOpen, setIsTranscribeOpen, transcribePatientId,
    requireDoctorOrAdmin, openTranscribeModal, openEmailModal,
    handleViewPatientDetails, handleOpenConsultation,
    loadTranscriptionsCount,
    loadConsultations: consultCtrl.loadConsultations,
  }
}
