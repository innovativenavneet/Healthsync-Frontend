import { AUTH_TEXT } from '../../../constants'
import { API_BASE_URL } from '../../../shared/api'
import { useAuthFormController } from '../controller/useAuthFormController'
import { AuthBrandPanel } from './AuthBrandPanel'
import { AuthForm } from './AuthForm'
import { AuthHealthStatus } from './AuthHealthStatus'

export function LoginView() {
  const ctrl = useAuthFormController()

  const heading =
    ctrl.tab === 'login'
      ? AUTH_TEXT.headingLogin
      : ctrl.tab === 'signup'
        ? AUTH_TEXT.headingSignup
        : AUTH_TEXT.headingGoogle

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-page-bg px-4 py-10">
      <div className="grid w-full max-w-[1040px] grid-cols-1 overflow-hidden rounded-[16px] border border-border-light bg-surface shadow-[0px_18px_45px_-20px_rgba(13,31,74,0.2)] lg:grid-cols-[1.05fr_1fr]">
        <AuthBrandPanel />

        <div className="flex flex-col justify-center px-7 py-9 lg:px-11 lg:py-11">
          <div className="mb-6">
            <h2 className="m-0 font-inter text-[22px] font-semibold text-black">
              {heading}
            </h2>
            <p className="mt-1.5 mb-0 font-open-sans text-[13px] text-text-muted">
              {AUTH_TEXT.loginSubtitle}
            </p>
          </div>

          <AuthForm
            variant="page"
            tab={ctrl.tab}
            name={ctrl.name}
            email={ctrl.email}
            password={ctrl.password}
            role={ctrl.role}
            googleToken={ctrl.googleToken}
            submitting={ctrl.submitting}
            error={ctrl.error}
            onTabChange={ctrl.handleTabChange}
            onNameChange={ctrl.setName}
            onEmailChange={ctrl.setEmail}
            onPasswordChange={ctrl.setPassword}
            onRoleChange={ctrl.setRole}
            onGoogleTokenChange={ctrl.setGoogleToken}
            onSubmit={ctrl.handleSubmit}
          />

          <AuthHealthStatus
            label={`${AUTH_TEXT.apiPrefix} ${API_BASE_URL.replace(/^https?:\/\//, '')}`}
            checking={ctrl.checkingHealth}
            result={ctrl.healthResult}
            error={ctrl.healthError}
            onCheck={() => void ctrl.handleCheckHealth()}
          />
        </div>
      </div>
    </div>
  )
}
