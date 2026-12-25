import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { APP_TEXT, CONSULTATION_TEXT, ROUTE_PATHS } from '../../../constants'
import { Navbar, ToastNotice } from '../../../shared/components'
import { useAuth } from '../../auth'
import { AideAssistant, EmailModal } from '../../chat'
import { useConsultationSessionController } from '../controller/useConsultationSessionController'
import {
  getConsultationPatient,
  getConsultationPatientId,
  getConsultationTranscriptions,
} from '../model/consultation.model'
import { ConsultationNotesDrawer } from './ConsultationNotesDrawer'
import { ConsultationReportCard } from './ConsultationReportCard'
import { ConsultationScribePanel } from './ConsultationScribePanel'

export function ConsultationSessionView() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { role } = useAuth()
  const ctrl = useConsultationSessionController(id)
  const [expanded, setExpanded] = useState(false)
  const [isNotesOpen, setIsNotesOpen] = useState(false)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const patient = getConsultationPatient(ctrl.consultation)
  const patientId = ctrl.consultation ? getConsultationPatientId(ctrl.consultation) : null
  const transcriptions = getConsultationTranscriptions(ctrl.consultation)

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => setToast(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate(ROUTE_PATHS.appointments)} className="btn-link no-underline">
              {CONSULTATION_TEXT.backToAppointments}
            </button>
            {ctrl.consultation && (
              <span className={ctrl.isCompleted ? 'hs-pill-active' : 'hs-pill-scheduled'}>
                {ctrl.isCompleted ? CONSULTATION_TEXT.completedBadge : CONSULTATION_TEXT.inProgressBadge}
              </span>
            )}
            {ctrl.consultation?.reportSent && (
              <span className="hs-pill-active">{CONSULTATION_TEXT.reportSentBadge}</span>
            )}
          </div>
          {ctrl.needsReportRetry && (
            <button type="button" disabled={ctrl.completing} onClick={() => void ctrl.completeVisit()} className="btn-danger">
              {CONSULTATION_TEXT.retryReportLabel}
            </button>
          )}
        </div>

        {ctrl.error && <p className="alert-error mb-4">{ctrl.error}</p>}
        {ctrl.notice && <p className="alert-success mb-4">{ctrl.notice}</p>}
        {ctrl.loading && !ctrl.consultation && (
          <p className="py-12 text-center font-open-sans text-[14px] text-text-muted">{CONSULTATION_TEXT.loadingSession}</p>
        )}

        {ctrl.consultation && (
          <>
            <div className={`grid grid-cols-1 gap-6 ${expanded ? '' : 'lg:grid-cols-2'}`}>
              <ConsultationReportCard
                consultation={ctrl.consultation}
                patient={patient}
                expanded={expanded}
                onToggleExpand={() => setExpanded((v) => !v)}
              />
              {!expanded && (
                <ConsultationScribePanel
                  transcriptions={transcriptions}
                  isRecording={ctrl.isRecording}
                  isPaused={ctrl.isPaused}
                  uploadingAudio={ctrl.uploadingAudio}
                  isCompleted={ctrl.isCompleted}
                  onStartRecording={() => void ctrl.startRecording()}
                  onTogglePause={ctrl.togglePause}
                  onStopRecording={ctrl.stopRecording}
                  onUploadFile={(file) => void ctrl.uploadAudio(file)}
                />
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-5 pr-20">
              <button
                type="button"
                disabled={ctrl.completing || (ctrl.isCompleted && !ctrl.needsReportRetry)}
                onClick={() => void ctrl.completeVisit()}
                title={CONSULTATION_TEXT.completeButtonTitle}
                className="hs-icon-circle text-[18px]"
              >
                ✓
              </button>
              <button type="button" onClick={() => setIsNotesOpen(true)} title={CONSULTATION_TEXT.notesButtonTitle} className="hs-icon-circle text-[18px]">
                ✎
              </button>
              <button type="button" onClick={() => setIsEmailOpen(true)} title={CONSULTATION_TEXT.emailButtonTitle} className="hs-icon-circle text-[18px]">
                ✉
              </button>
            </div>

            <ConsultationNotesDrawer
              open={isNotesOpen}
              consultation={ctrl.consultation}
              saving={ctrl.saving}
              isCompleted={ctrl.isCompleted}
              onClose={() => setIsNotesOpen(false)}
              onSave={ctrl.saveNotes}
            />
            <EmailModal open={isEmailOpen} initialPatientId={patientId} onClose={() => setIsEmailOpen(false)} onSent={(msg) => setToast(msg)} />
          </>
        )}
      </main>

      <AideAssistant />
      <ToastNotice message={toast} />
    </div>
  )
}
