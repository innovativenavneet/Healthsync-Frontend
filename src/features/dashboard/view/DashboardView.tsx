import { useState } from 'react'
import calendarIcon from '../../../assets/calendar.svg'
import peopleIcon from '../../../assets/people.svg'
import pendingReviewsIcon from '../../../assets/pending-reviews.svg'
import { APP_TEXT, DASHBOARD_TEXT } from '../../../constants'
import { Navbar, StatCard, ToastNotice } from '../../../shared/components'
import { useAuth } from '../../auth'
import { useDashboardController } from '../controller/useDashboardController'
import {
  DASHBOARD_ACTIONS,
  type DashboardActionKey,
} from '../model/dashboard.model'
import { DashboardModals } from './DashboardModals'

export function DashboardView() {
  const { role, isAuthModalOpen, openAuthModal, closeAuthModal } = useAuth()
  const ctrl = useDashboardController()
  const [isCreatePatientOpen, setIsCreatePatientOpen] = useState(false)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)

  const handleAction = (key: DashboardActionKey) => {
    if (key === 'createPatient') setIsCreatePatientOpen(true)
    if (key === 'sendEmail') setIsEmailOpen(true)
    if (key === 'transcribe') setIsTranscribeOpen(true)
  }

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={openAuthModal}
        onNotificationClick={() => ctrl.showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 font-inter text-[24px] font-bold text-navy">
              {DASHBOARD_TEXT.title}
            </h1>
            <p className="mt-1 mb-0 font-open-sans text-[14px] text-text-muted">
              {DASHBOARD_TEXT.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void ctrl.refreshData()}
            className="btn-outline-navy"
          >
            {APP_TEXT.refreshLabel}
          </button>
        </div>

        <section
          aria-label={DASHBOARD_TEXT.overviewHeading}
          className="grid grid-cols-1 gap-[24px] md:grid-cols-3"
        >
          <StatCard
            label={DASHBOARD_TEXT.patientsCountLabel}
            value={ctrl.patients.length}
            iconSrc={peopleIcon}
            iconWidth={30}
            iconHeight={30}
          />
          <StatCard
            label={DASHBOARD_TEXT.transcriptionsCountLabel}
            value={ctrl.transcriptionsCount}
            iconSrc={calendarIcon}
            iconWidth={27}
            iconHeight={27}
          />
          <StatCard
            label={DASHBOARD_TEXT.pendingCountLabel}
            value={ctrl.pendingCount}
            iconSrc={pendingReviewsIcon}
            iconWidth={30}
            iconHeight={30}
          />
        </section>

        <section className="mt-6">
          <h2 className="section-heading mb-4">{DASHBOARD_TEXT.quickActionsHeading}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {DASHBOARD_ACTIONS.map((action) => (
              <button
                key={action.key}
                type="button"
                onClick={() => handleAction(action.key)}
                className="card-surface cursor-pointer p-5 text-left transition-transform hover:-translate-y-0.5"
              >
                <h3 className="subsection-heading">{action.title}</h3>
                <p className="mt-1.5 mb-0 font-open-sans text-[13px] text-text-muted">
                  {action.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="card-surface mt-6 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-heading">{DASHBOARD_TEXT.serverStatusHeading}</h2>
            <button
              type="button"
              onClick={() => void ctrl.checkHealth()}
              disabled={ctrl.checkingHealth}
              className="btn-secondary text-navy"
            >
              {ctrl.checkingHealth ? APP_TEXT.checkingLabel : APP_TEXT.checkHealthLabel}
            </button>
          </div>
          {ctrl.health && (
            <p className="alert-success mt-3">
              {ctrl.health.status}: {ctrl.health.message}
            </p>
          )}
          {ctrl.healthError && <p className="alert-error mt-3">{ctrl.healthError}</p>}
        </section>
      </main>

      <DashboardModals
        patients={ctrl.patients}
        isAuthModalOpen={isAuthModalOpen}
        isCreatePatientOpen={isCreatePatientOpen}
        isEmailOpen={isEmailOpen}
        isTranscribeOpen={isTranscribeOpen}
        onCloseAuth={closeAuthModal}
        onCloseCreatePatient={() => setIsCreatePatientOpen(false)}
        onCloseEmail={() => setIsEmailOpen(false)}
        onCloseTranscribe={() => setIsTranscribeOpen(false)}
        onOpenCreatePatient={() => setIsCreatePatientOpen(true)}
        onOpenEmail={() => setIsEmailOpen(true)}
        onOpenTranscribe={() => setIsTranscribeOpen(true)}
        onNotice={ctrl.showNotice}
        onRefresh={ctrl.refreshData}
      />
      <ToastNotice message={ctrl.notice} />
    </div>
  )
}
