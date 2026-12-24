import { AUTH_TEXT } from '../../../constants'
import { API_BASE_URL } from '../../../shared/api'
import { Modal } from '../../../shared/components'
import { useAuth } from '../controller/AuthContext'
import { useAuthFormController } from '../controller/useAuthFormController'
import { AuthForm } from './AuthForm'
import { AuthHealthStatus } from './AuthHealthStatus'

interface AuthModalProps {
  open: boolean
  onClose: () => void
  onAuthenticated?: (message: string) => void
  onOpenCreatePatient?: () => void
  onOpenEmail?: () => void
  onOpenTranscribe?: () => void
}

export function AuthModal({
  open,
  onClose,
  onAuthenticated,
  onOpenCreatePatient,
  onOpenEmail,
  onOpenTranscribe,
}: AuthModalProps) {
  const { isAuthenticated, isPatientRole, user, logout } = useAuth()
  const ctrl = useAuthFormController(onAuthenticated, onClose)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        isAuthenticated
          ? AUTH_TEXT.modalTitleAuthenticated
          : AUTH_TEXT.modalTitleUnauthenticated
      }
      subtitle={`${AUTH_TEXT.backendPrefix} ${API_BASE_URL}`}
    >
      {isAuthenticated ? (
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border-light bg-pill-bg p-4">
            <div>
              <p className="m-0 font-inter text-[15px] font-semibold text-navy">
                {user?.name || AUTH_TEXT.authenticatedUserFallback}
              </p>
              <p className="mt-1 mb-0 font-open-sans text-[13px] text-text-muted">
                {user?.email || AUTH_TEXT.jwtActiveFallback}
              </p>
            </div>
            {user?.role && <span className="badge-role capitalize">{user.role}</span>}
          </div>

          {isPatientRole ? (
            <p className="m-0 rounded-[8px] border border-border-light bg-surface-soft px-3 py-2.5 font-open-sans text-[13px] text-text-muted">
              {AUTH_TEXT.patientRoleNoticePrefix}
              <strong>{AUTH_TEXT.patientRoleNoticeRole}</strong>
              {AUTH_TEXT.patientRoleNoticeSuffix}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenCreatePatient?.()
                }}
                className="btn-outline-navy py-2.5"
              >
                {AUTH_TEXT.quickNewPatient}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenEmail?.()
                }}
                className="btn-outline-navy py-2.5"
              >
                {AUTH_TEXT.quickSendEmail}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenTranscribe?.()
                }}
                className="btn-outline-navy py-2.5"
              >
                {AUTH_TEXT.quickTranscriptions}
              </button>
            </div>
          )}

          <div className="flex justify-end border-t border-border-light pt-4">
            <button
              type="button"
              onClick={() => {
                logout()
                onAuthenticated?.(AUTH_TEXT.signedOutSuccess)
                onClose()
              }}
              className="btn-danger"
            >
              {AUTH_TEXT.signOutLabel}
            </button>
          </div>
        </div>
      ) : (
        <AuthForm
          variant="modal"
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
      )}

      <AuthHealthStatus
        label={AUTH_TEXT.verifyServerHint}
        checking={ctrl.checkingHealth}
        result={ctrl.healthResult}
        error={ctrl.healthError}
        onCheck={() => void ctrl.handleCheckHealth()}
      />
    </Modal>
  )
}
