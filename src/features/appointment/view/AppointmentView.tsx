import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { APP_TEXT, APPOINTMENT_TEXT, ROUTE_PATHS, TOAST_DURATION_MS } from '../../../constants'
import { Navbar, ToastNotice } from '../../../shared/components'
import type { PatientCheckedInEvent, PatientRecord } from '../../../shared/types'
import { useAuth } from '../../auth'
import { AideAssistant, EmailModal } from '../../chat'
import { isConsultationCompleted, useConsultationsController } from '../../consultation'
import { CreatePatientModal, PatientDetailModal, usePatientsController } from '../../patient'
import { ConsultationTranscribeModal } from './ConsultationTranscribeModal'
import { PatientListTable } from './PatientListTable'

export function AppointmentView() {
  const navigate = useNavigate()
  const { role, isPatientRole } = useAuth()
  const [notice, setNotice] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)
  const [emailPatientId, setEmailPatientId] = useState<string | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice((curr) => (curr === message ? null : curr)), TOAST_DURATION_MS)
  }, [])

  const handleCheckInEvent = useCallback((event: PatientCheckedInEvent) => {
    showNotice(`${APPOINTMENT_TEXT.checkedInToast} ${event.patient?.name || ''}`)
  }, [showNotice])

  const patientsCtrl = usePatientsController(!isPatientRole)
  const consultCtrl = useConsultationsController(!isPatientRole, handleCheckInEvent)
  const livePatients = patientsCtrl.livePatients || []

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return livePatients.filter((p) => {
      if (statusFilter !== 'all' && (p.status || 'active').toLowerCase() !== statusFilter) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p._id.toLowerCase().includes(q)
      )
    })
  }, [livePatients, searchQuery, statusFilter])

  const activeCount = consultCtrl.consultations.filter((c) => !isConsultationCompleted(c.status)).length

  const handleStartOrResume = async (patient: PatientRecord, activeVisitId?: string) => {
    if (activeVisitId) { navigate(ROUTE_PATHS.consultationPath(activeVisitId)); return }
    const created = await consultCtrl.checkInPatient(patient._id)
    if (created?._id) navigate(ROUTE_PATHS.consultationPath(created._id))
  }

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="hs-eyebrow">{APPOINTMENT_TEXT.eyebrow}</p>
            <h1 className="hs-page-title mt-1">{APPOINTMENT_TEXT.pageTitle}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="card-stat px-5 py-3 text-center">
              <div className="font-inter text-[22px] font-bold text-[#001540]">{String(livePatients.length).padStart(2, '0')}</div>
              <div className="font-inter text-[11px] text-[#57637d]">{APPOINTMENT_TEXT.totalPatientsLabel}</div>
            </div>
            <div className="card-stat px-5 py-3 text-center">
              <div className="font-inter text-[22px] font-bold text-[#bf2727]">{String(activeCount).padStart(2, '0')}</div>
              <div className="font-inter text-[11px] text-[#57637d]">{APPOINTMENT_TEXT.activeSessionsLabel}</div>
            </div>
            {!isPatientRole && (
              <div className="flex gap-2">
                <button type="button" onClick={() => setIsCreateOpen(true)} className="btn-primary">
                  {APPOINTMENT_TEXT.newPatientButton}
                </button>
                <button type="button" onClick={() => setIsTranscribeOpen(true)} className="btn-outline-navy">
                  {APPOINTMENT_TEXT.savedTranscriptionsHeading}
                </button>
              </div>
            )}
          </div>
        </div>

        {consultCtrl.error && <p className="alert-error">{consultCtrl.error}</p>}

        {isPatientRole ? (
          <div className="card-surface p-6 font-open-sans text-[14px] text-navy">
            {APPOINTMENT_TEXT.patientAppointmentsNote}
          </div>
        ) : (
          <PatientListTable
            patients={filteredPatients}
            consultations={consultCtrl.consultations}
            checkingInId={consultCtrl.checkingInId}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            onSearchChange={setSearchQuery}
            onStatusFilterChange={setStatusFilter}
            onViewPatient={setSelectedPatient}
            onStartOrResume={(p, id) => void handleStartOrResume(p, id)}
          />
        )}
      </main>

      <PatientDetailModal
        open={Boolean(selectedPatient)}
        patientId={selectedPatient?._id || null}
        initialPatient={selectedPatient}
        startingCheckIn={Boolean(selectedPatient && consultCtrl.checkingInId === selectedPatient._id)}
        onClose={() => setSelectedPatient(null)}
        onUpdated={() => void patientsCtrl.loadPatients()}
        onCheckIn={(pid) => {
          const p = livePatients.find((x) => x._id === pid)
          if (p) void handleStartOrResume(p)
        }}
        onEmailPatient={(pid) => { setSelectedPatient(null); setEmailPatientId(pid) }}
        onTranscribePatient={() => { setSelectedPatient(null); setIsTranscribeOpen(true) }}
      />
      <CreatePatientModal open={isCreateOpen} onClose={() => setIsCreateOpen(false)} onCreated={() => void patientsCtrl.loadPatients()} />
      <ConsultationTranscribeModal open={isTranscribeOpen} patients={livePatients} consultations={consultCtrl.consultations} onClose={() => setIsTranscribeOpen(false)} />
      <EmailModal open={Boolean(emailPatientId)} initialPatientId={emailPatientId} onClose={() => setEmailPatientId(null)} onSent={showNotice} />
      <AideAssistant />
      <ToastNotice message={notice} />
    </div>
  )
}
