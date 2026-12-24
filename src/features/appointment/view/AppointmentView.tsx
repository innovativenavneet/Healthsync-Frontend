import { useState } from 'react'
import userRoundPlusIcon from '../../../assets/user-round-plus.svg'
import { APP_TEXT, APPOINTMENT_TEXT, TOAST_DURATION_MS } from '../../../constants'
import { Navbar, ToastNotice } from '../../../shared/components'
import { AuthModal, useAuth } from '../../auth'
import { usePatientsController } from '../../patient'
import { useTasksController } from '../controller/useTasksController'
import { ConsultationTranscribeModal } from './ConsultationTranscribeModal'
import { TasksCard } from './TasksCard'
import { UpcomingConsultationsCard } from './UpcomingConsultationsCard'

export function AppointmentView() {
  const { role, isPatientRole, isAuthModalOpen, openAuthModal, closeAuthModal } =
    useAuth()
  const { tasks, toggleTask } = useTasksController()
  const { livePatients } = usePatientsController(!isPatientRole)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((curr) => (curr === message ? null : curr)),
      TOAST_DURATION_MS,
    )
  }

  const handleStartConsultation = () => {
    if (isPatientRole) {
      showNotice(APP_TEXT.doctorOnlyNotice)
      return
    }
    setIsTranscribeOpen(true)
  }

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={openAuthModal}
        onNotificationClick={() => showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 font-inter text-[24px] font-bold text-navy">
              {APPOINTMENT_TEXT.pageTitle}
            </h1>
            <p className="mt-1 mb-0 font-open-sans text-[14px] text-text-muted">
              {APPOINTMENT_TEXT.pageSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleStartConsultation}
            className="btn-primary flex items-center gap-[10px] px-[12px] py-[9px]"
          >
            <img src={userRoundPlusIcon} alt="" width={16} height={17} />
            <span>{APPOINTMENT_TEXT.startConsultationButton}</span>
          </button>
        </div>

        {isPatientRole && (
          <p className="mb-5 rounded-[8px] border border-border-light bg-pill-bg px-4 py-3 font-open-sans text-[13px] text-navy">
            {APPOINTMENT_TEXT.patientAppointmentsNote}
          </p>
        )}

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          <UpcomingConsultationsCard />
          <TasksCard
            tasks={tasks}
            onToggleTask={toggleTask}
            onViewAll={() => showNotice(APPOINTMENT_TEXT.pageTitle)}
          />
        </div>
      </main>

      <AuthModal
        open={isAuthModalOpen}
        onClose={closeAuthModal}
        onAuthenticated={showNotice}
        onOpenTranscribe={() => setIsTranscribeOpen(true)}
      />
      <ConsultationTranscribeModal
        open={isTranscribeOpen}
        patients={livePatients || []}
        onClose={() => setIsTranscribeOpen(false)}
      />
      <ToastNotice message={notice} />
    </div>
  )
}
