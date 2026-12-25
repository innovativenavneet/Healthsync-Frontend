import { Link } from 'react-router-dom'
import onehealthLogo from '../../../assets/onehealth-logo.png'
import { APP_TEXT, ROUTE_PATHS, VERIFICATION_TEXT } from '../../../constants'
import { useAuth } from '../controller/AuthContext'
import { useVerifyEmailController } from '../controller/useVerifyEmailController'

export function VerifyEmailView() {
  const { isAuthenticated } = useAuth()
  const ctrl = useVerifyEmailController()

  return (
    <div className="page-shell flex items-center justify-center p-6">
      <main className="card-surface w-full max-w-[480px] p-7">
        <div className="mb-5 flex flex-col items-center text-center">
          <img
            src={onehealthLogo}
            alt={APP_TEXT.brandAlt}
            className="mb-4 h-[44px] w-auto object-contain"
          />
          <h1 className="m-0 font-inter text-[22px] font-bold text-[#001540]">
            {VERIFICATION_TEXT.pageTitle}
          </h1>
          <p className="mt-2 mb-0 font-open-sans text-[14px] text-text-muted">
            {VERIFICATION_TEXT.pageSubtitle}
          </p>
        </div>

        <form onSubmit={ctrl.handleVerify} className="flex flex-col gap-4">
          <label className="field-label">
            <span className="field-label-text">{VERIFICATION_TEXT.tokenLabel}</span>
            <input
              required
              value={ctrl.token}
              onChange={(e) => ctrl.setToken(e.target.value)}
              placeholder={VERIFICATION_TEXT.tokenPlaceholder}
              className="input-field-lg"
            />
          </label>

          {ctrl.error && <p className="alert-error">{ctrl.error}</p>}
          {ctrl.success && <p className="alert-success">{ctrl.success}</p>}

          <button
            type="submit"
            disabled={ctrl.submitting}
            className="btn-primary py-2.5 text-[14px]"
          >
            {ctrl.submitting
              ? VERIFICATION_TEXT.verifyingLabel
              : VERIFICATION_TEXT.submitLabel}
          </button>
        </form>

        {ctrl.canResend && (
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-light pt-4">
            <span className="font-open-sans text-[13px] text-text-muted">
              {VERIFICATION_TEXT.resendPrompt}
            </span>
            <button
              type="button"
              disabled={ctrl.resending}
              onClick={() => void ctrl.handleResend()}
              className="btn-outline-navy py-1.5 text-[12px]"
            >
              {ctrl.resending
                ? VERIFICATION_TEXT.resendingLabel
                : VERIFICATION_TEXT.resendButton}
            </button>
          </div>
        )}

        <div className="mt-5 flex justify-center gap-5 border-t border-border-light pt-4">
          {isAuthenticated ? (
            <>
              <Link to={ROUTE_PATHS.profile} className="btn-link no-underline">
                {VERIFICATION_TEXT.backToProfile}
              </Link>
              <Link to={ROUTE_PATHS.home} className="btn-link no-underline">
                {VERIFICATION_TEXT.backToHome}
              </Link>
            </>
          ) : (
            <Link to={ROUTE_PATHS.login} className="btn-link no-underline">
              {VERIFICATION_TEXT.backToLogin}
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}
