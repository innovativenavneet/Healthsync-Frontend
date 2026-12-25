import { Link, useNavigate } from 'react-router-dom'
import { APP_TEXT, PROFILE_TEXT, ROUTE_PATHS } from '../../../constants'
import { Navbar, ToastNotice } from '../../../shared/components'
import { AideAssistant } from '../../chat'
import { MyPatientRecordCard } from '../../patient'
import { useProfileController } from '../controller/useProfileController'
import { getProfileSpecialty, isUserVerified } from '../model/profile.model'

export function ProfileView() {
  const navigate = useNavigate()
  const ctrl = useProfileController()
  const { user, role, isPatientRole, verificationRequired, logout } = ctrl.auth
  const verified = isUserVerified(user, verificationRequired)
  const displayName = user?.name || APP_TEXT.defaultUserName

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => ctrl.setNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[310px_minmax(0,1fr)]">
          <section className="relative flex min-h-[290px] items-center justify-center rounded-[12px] bg-[#dceafa] p-8 shadow-sm">
            <svg viewBox="0 0 180 180" className="h-[190px] w-[190px]" aria-label={PROFILE_TEXT.photoAria}>
              <circle cx="90" cy="96" r="68" fill="#c9dcf3" />
              <path d="M58 58c0 34 18 52 32 52s32-18 32-52" fill="none" stroke="#0d1f4a" strokeWidth="7" strokeLinecap="round" />
              <circle cx="58" cy="54" r="6" fill="#0d1f4a" />
              <circle cx="122" cy="54" r="6" fill="#0d1f4a" />
              <path d="M90 110v28c0 12-8 20-20 20s-16-8-16-14" fill="none" stroke="#0d1f4a" strokeWidth="7" strokeLinecap="round" />
              <circle cx="54" cy="142" r="14" fill="#fff" stroke="#0d1f4a" strokeWidth="6" />
              <rect x="96" y="76" width="54" height="68" rx="8" fill="#fff" stroke="#dce6f2" strokeWidth="3" transform="rotate(-10 123 110)" />
              <circle cx="120" cy="98" r="11" fill="#edf3fb" stroke="#0b5385" strokeWidth="2.5" />
              <path d="M120 93v10M115 98h10" stroke="#0b5385" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <button
              type="button"
              onClick={() => ctrl.setNotice(PROFILE_TEXT.defaultHospital)}
              aria-label={PROFILE_TEXT.cameraAria}
              className="absolute right-4 bottom-4 flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-[#0b3f8a] text-[16px] text-white shadow-md"
            >
              📷
            </button>
          </section>

          <section className="card-surface flex flex-col justify-between p-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-light pb-4">
                <div>
                  <h1 className="m-0 font-inter text-[28px] font-bold text-[#0d1f4a]">{displayName}</h1>
                  <p className="mt-1 mb-0 font-inter text-[15px] text-[#5b7ba6]">{getProfileSpecialty(user)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={verified ? 'hs-pill-active' : 'hs-pill-warning'}>
                    {verified ? PROFILE_TEXT.verifiedBadge : PROFILE_TEXT.unverifiedBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => { logout(); navigate(ROUTE_PATHS.login) }}
                    className="btn-danger px-3.5 py-1.5 text-[12px]"
                  >
                    {PROFILE_TEXT.signOutLabel}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 text-[14px] text-[#0d1f4a]">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#edf3fb] text-[#0b5385]">✉</span>
                  <span>{user?.email || PROFILE_TEXT.defaultPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#edf3fb] text-[#0b5385]">☎</span>
                  <span>{ctrl.myRecord.patient?.phone || PROFILE_TEXT.defaultPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#edf3fb] text-[#0b5385]">⌘</span>
                  <span className="capitalize">{role || 'user'} • {PROFILE_TEXT.defaultHospital}</span>
                </div>
              </div>
            </div>

            {isPatientRole && !verified && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#f5d59c] bg-[#fff6e6] px-4 py-3">
                <span className="font-open-sans text-[13px] text-[#7a4f00]">{PROFILE_TEXT.unverifiedBadge}</span>
                <div className="flex gap-2">
                  <Link to={ROUTE_PATHS.verifyEmail} className="btn-primary py-1.5 text-[12px] no-underline">
                    {PROFILE_TEXT.verifyEmailCta}
                  </Link>
                  <button type="button" disabled={ctrl.resending} onClick={() => void ctrl.handleResendVerification()}
                    className="btn-secondary py-1.5 text-[12px]">
                    {ctrl.resending ? PROFILE_TEXT.resendingLabel : PROFILE_TEXT.resendVerificationLabel}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {ctrl.error && <p className="alert-error">{ctrl.error}</p>}
        {ctrl.notice && <p className="alert-success">{ctrl.notice}</p>}

        {isPatientRole ? (
          <MyPatientRecordCard
            patient={ctrl.myRecord.patient}
            consultations={ctrl.myRecord.consultations}
            loading={ctrl.myRecord.loading}
            error={ctrl.myRecord.error}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="card-surface p-6">
              <h2 className="m-0 mb-4 border-b border-border-light pb-3 font-inter text-[18px] font-bold text-[#0d1f4a]">
                {PROFILE_TEXT.professionalDetailsHeading}
              </h2>
              <div className="flex flex-col gap-3 text-[13px]">
                <div className="grid grid-cols-[150px_1fr] overflow-hidden rounded-[8px] border border-border-light"><span className="bg-[#edf3fb] px-3.5 py-2.5 font-semibold text-[#0d1f4a]">{PROFILE_TEXT.currentHospitalLabel}</span><span className="px-3.5 py-2.5 text-[#2a2a2a]">{PROFILE_TEXT.defaultHospital}</span></div>
                <div className="grid grid-cols-[150px_1fr] overflow-hidden rounded-[8px] border border-border-light"><span className="bg-[#edf3fb] px-3.5 py-2.5 font-semibold text-[#0d1f4a]">{PROFILE_TEXT.licenseNumberLabel}</span><span className="px-3.5 py-2.5 text-[#2a2a2a]">{PROFILE_TEXT.defaultLicense}</span></div>
                <div className="grid grid-cols-[150px_1fr] overflow-hidden rounded-[8px] border border-border-light"><span className="bg-[#edf3fb] px-3.5 py-2.5 font-semibold text-[#0d1f4a]">{PROFILE_TEXT.licenseExpiryLabel}</span><span className="px-3.5 py-2.5 text-[#2a2a2a]">{PROFILE_TEXT.defaultExpiry}</span></div>
              </div>
            </section>

            <section className="card-surface p-6">
              <h2 className="m-0 mb-4 border-b border-border-light pb-3 font-inter text-[18px] font-bold text-[#0d1f4a]">
                {PROFILE_TEXT.apiToolsHeading}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Link to={ROUTE_PATHS.dashboard} className="btn-outline-navy py-3 text-center no-underline">{PROFILE_TEXT.openDashboardLabel}</Link>
                <Link to={ROUTE_PATHS.appointments} className="btn-outline-navy py-3 text-center no-underline">{PROFILE_TEXT.openAppointmentsLabel}</Link>
                <Link to={ROUTE_PATHS.chat} className="btn-outline-navy py-3 text-center no-underline">{PROFILE_TEXT.openChatLabel}</Link>
              </div>
            </section>
          </div>
        )}
      </main>

      <AideAssistant />
      <ToastNotice message={ctrl.notice} />
    </div>
  )
}
