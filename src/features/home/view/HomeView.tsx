import { Link, useNavigate } from 'react-router-dom'
import calendarIcon from '../../../assets/calendar.svg'
import peopleIcon from '../../../assets/people.svg'
import pendingReviewsIcon from '../../../assets/pending-reviews.svg'
import userRoundPlusIcon from '../../../assets/user-round-plus.svg'
import { APP_TEXT, HOME_TEXT, ROUTE_PATHS, VERIFICATION_TEXT } from '../../../constants'
import { Navbar, StatCard, ToastNotice } from '../../../shared/components'
import { TasksCard, UpcomingConsultationsCard } from '../../appointment'
import { AideAssistant } from '../../chat'
import { RecentPatientsCard } from '../../patient'
import { useHomeController } from '../controller/useHomeController'
import { HomeModals } from './HomeModals'

export function HomeView() {
  const navigate = useNavigate()
  const ctrl = useHomeController()

  return (
    <div className="page-shell"> 
    
      <Navbar
        role={ctrl.auth.role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => ctrl.showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container">
        {ctrl.auth.verificationRequired && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#f5d59c] bg-[#fff6e6] px-4 py-3">
            <span className="font-open-sans text-[13px] text-[#7a4f00]">
              {VERIFICATION_TEXT.unverifiedBannerTitle}
            </span>
            <Link to={ROUTE_PATHS.verifyEmail} className="btn-primary py-1.5 text-[12px] no-underline">
              {VERIFICATION_TEXT.unverifiedBannerAction}
            </Link>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="m-0 font-inter text-[22px] leading-normal text-black">
              <span className="font-normal">{HOME_TEXT.greetingMorning}</span>{' '}
              <span className="font-bold">{ctrl.greetingName}!</span>
            </h1>
            <span
              className="badge-role"
              aria-label={`${HOME_TEXT.roleAriaPrefix} ${ctrl.roleLabel}`}
            >
              {ctrl.roleLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => ctrl.openTranscribeModal(null)}
            className="btn-primary flex items-center justify-center gap-[10px] rounded-[4px] px-[10px] py-[8px] text-[14px] whitespace-nowrap"
          >
            <img
              src={userRoundPlusIcon}
              alt=""
              width={16.8333}
              height={17.6667}
              className="block max-w-none"
            />
            <span>{HOME_TEXT.startConsultation}</span>
          </button>
        </div>

        <section
          aria-label={HOME_TEXT.summaryMetricsAria}
          className="mt-[20px] grid grid-cols-1 gap-[24px] md:grid-cols-3"
        >
          <StatCard
            label={HOME_TEXT.statAppointments}
            value={ctrl.appointmentsCountValue}
            iconSrc={calendarIcon}
            iconWidth={27}
            iconHeight={27}
            onClick={() => navigate(ROUTE_PATHS.appointments)}
          />
          <StatCard
            label={HOME_TEXT.statTotalPatients}
            value={ctrl.totalPatientsValue}
            iconSrc={peopleIcon}
            iconWidth={30}
            iconHeight={30}
            onClick={() =>
              ctrl.requireDoctorOrAdmin(() => ctrl.setIsCreatePatientOpen(true))
            }
          />
          <StatCard
            label={HOME_TEXT.statPendingReviews}
            value={ctrl.pendingReviewsValue}
            iconSrc={pendingReviewsIcon}
            iconWidth={30}
            iconHeight={30}
            onClick={() => ctrl.openTranscribeModal(null)}
          />
        </section>

        <div className="mt-[22px] grid grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,655fr)_minmax(0,612fr)]">
          <div className="flex flex-col gap-[15px]">
            <UpcomingConsultationsCard
              consultations={ctrl.upcomingConsultations}
              loading={ctrl.consultationsLoading}
              onOpenConsultation={ctrl.handleOpenConsultation}
            />
            <TasksCard
              tasks={ctrl.tasks}
              loading={ctrl.consultationsLoading}
              onToggleTask={ctrl.toggleTask}
              onViewAll={() => navigate(ROUTE_PATHS.appointments)}
            />
          </div>

          <RecentPatientsCard
            patients={ctrl.patientsCtrl.filteredPatients}
            searchQuery={ctrl.patientsCtrl.searchQuery}
            loading={ctrl.patientsCtrl.loading}
            onSearchChange={ctrl.patientsCtrl.setSearchQuery}
            onViewAll={() =>
              ctrl.requireDoctorOrAdmin(() => ctrl.setIsCreatePatientOpen(true))
            }
            onViewDetails={ctrl.handleViewPatientDetails}
          />
        </div>
      </main>

      <AideAssistant />

      <HomeModals ctrl={ctrl} />
      
      <ToastNotice message={ctrl.notice} />
    </div>
  )
}
