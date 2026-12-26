import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import calendarIcon from '../../../assets/calendar.svg'
import peopleIcon from '../../../assets/people.svg'
import pendingReviewsIcon from '../../../assets/pending-reviews.svg'
import { APP_TEXT, DASHBOARD_OVERVIEW_TEXT, DASHBOARD_TEXT, ROUTE_PATHS } from '../../../constants'
import { LoadingDots, Navbar, Shimmer, ToastNotice } from '../../../shared/components'
import { useAuth } from '../../auth'
import { AideAssistant } from '../../chat'
import { useDashboardController } from '../controller/useDashboardController'
import { DASHBOARD_ACTIONS, type DashboardActionKey } from '../model/dashboard.model'
import { DashboardModals } from './DashboardModals'
import { DashboardScheduleCard } from './DashboardScheduleCard'

export function DashboardView() {
  const navigate = useNavigate()
  const { role, isAuthModalOpen, closeAuthModal } = useAuth()
  const ctrl = useDashboardController()
  const [isCreatePatientOpen, setIsCreatePatientOpen] = useState(false)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [isTranscribeOpen, setIsTranscribeOpen] = useState(false)

  const handleAction = (key: DashboardActionKey) => {
    if (key === 'createPatient') setIsCreatePatientOpen(true)
    if (key === 'sendEmail') setIsEmailOpen(true)
    if (key === 'transcribe') setIsTranscribeOpen(true)
  }

  const kpis = [
    { label: DASHBOARD_OVERVIEW_TEXT.totalPatientsLabel, value: ctrl.patients.length, pill: DASHBOARD_OVERVIEW_TEXT.totalPatientsTrend, pillClass: 'hs-pill-scheduled', icon: peopleIcon, bg: 'bg-[#e6f5ff]' },
    { label: DASHBOARD_OVERVIEW_TEXT.appointmentsTodayLabel, value: ctrl.activeCount, pill: DASHBOARD_OVERVIEW_TEXT.appointmentsTodayTrend, pillClass: 'hs-pill-active', icon: calendarIcon, bg: 'bg-[#e0f2e2]' },
    { label: DASHBOARD_OVERVIEW_TEXT.completedVisitsLabel, value: ctrl.completedCount, pill: DASHBOARD_OVERVIEW_TEXT.completedVisitsTrend, pillClass: 'hs-pill-warning', icon: calendarIcon, bg: 'bg-[#fff6e6]' },
    { label: DASHBOARD_OVERVIEW_TEXT.pendingCasesLabel, value: ctrl.transcriptionsCount, pill: DASHBOARD_OVERVIEW_TEXT.pendingCasesTrend, pillClass: 'hs-pill-danger', icon: pendingReviewsIcon, bg: 'bg-[#ffe2e2]' },
  ]

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => ctrl.showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="hs-eyebrow">{DASHBOARD_OVERVIEW_TEXT.eyebrow}</p>
            <h1 className="hs-page-title mt-1">{DASHBOARD_OVERVIEW_TEXT.heading}</h1>
          </div>
          <button type="button" onClick={() => void ctrl.refreshData()} className="btn-outline-navy">
            {APP_TEXT.refreshLabel}
          </button>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="card-surface flex items-start justify-between p-5">
              <div>
                {ctrl.loading
                  ? <Shimmer className="h-3 w-28" />
                  : <p className="m-0 font-inter text-[11px] font-bold tracking-[0.06em] text-[#4b4b4b]">{kpi.label}</p>}
                <p className="mt-1.5 mb-2.5 font-inter text-[28px] font-bold text-[#001540]">
                  {ctrl.loading
                    ? <LoadingDots label={kpi.label} />
                    : String(kpi.value).padStart(2, '0')}
                </p>
                {ctrl.loading
                  ? <Shimmer className="h-4 w-20" />
                  : <span className={`${kpi.pillClass} text-[10px] tracking-[0.05em]`}>{kpi.pill}</span>}
              </div>
              {ctrl.loading
                ? <Shimmer className="size-10 rounded-[8px]" />
                : (
                  <div className={`flex size-10 shrink-0 items-center justify-center rounded-[8px] ${kpi.bg}`}>
                    <img src={kpi.icon} alt="" width={22} height={22} />
                  </div>
                )}
            </div>
          ))}
        </section>

        <DashboardScheduleCard consultations={ctrl.consultations} loading={ctrl.loading} />

        <section>
          <h2 className="section-heading mb-3">{DASHBOARD_TEXT.quickActionsHeading}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {DASHBOARD_ACTIONS.map((action) => (
              <button
                key={action.key}
                type="button"
                onClick={() => handleAction(action.key)}
                className="card-surface cursor-pointer p-5 text-left transition-transform hover:-translate-y-0.5"
              >
                <h3 className="subsection-heading">{action.title}</h3>
                <p className="mt-1.5 mb-0 font-open-sans text-[13px] text-text-muted">{action.description}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="card-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-heading">{DASHBOARD_TEXT.serverStatusHeading}</h2>
            <button type="button" onClick={() => void ctrl.checkHealth()} disabled={ctrl.checkingHealth} className="btn-secondary text-navy">
              {ctrl.checkingHealth ? APP_TEXT.checkingLabel : APP_TEXT.checkHealthLabel}
            </button>
          </div>
          {ctrl.health && <p className="alert-success mt-3">{ctrl.health.status}: {ctrl.health.message}</p>}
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
      <AideAssistant />
      <ToastNotice message={ctrl.notice} />
    </div>
  )
}
