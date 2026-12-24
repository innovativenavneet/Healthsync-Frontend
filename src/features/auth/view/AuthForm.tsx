import type { FormEvent } from 'react'
import { APP_TEXT, AUTH_TEXT } from '../../../constants'
import type { UserRole } from '../../../shared/types'
import type { AuthTab } from '../model/auth.model'
import { AUTH_TABS, AuthTabBar } from './AuthHealthStatus'

interface AuthFormProps {
  tab: AuthTab
  name: string
  email: string
  password: string
  role: UserRole
  googleToken: string
  submitting: boolean
  error: string | null
  variant?: 'page' | 'modal'
  onTabChange: (tab: AuthTab) => void
  onNameChange: (v: string) => void
  onEmailChange: (v: string) => void
  onPasswordChange: (v: string) => void
  onRoleChange: (v: UserRole) => void
  onGoogleTokenChange: (v: string) => void
  onSubmit: (e: FormEvent) => void
}

export function AuthForm(props: AuthFormProps) {
  const { tab, variant = 'page' } = props
  const inputCls = variant === 'page' ? 'input-field-lg' : 'input-field'
  const submitLabel = props.submitting
    ? variant === 'page'
      ? AUTH_TEXT.submittingLogin
      : APP_TEXT.pleaseWaitLabel
    : tab === 'login'
      ? AUTH_TEXT.submitLogin
      : tab === 'signup'
        ? variant === 'page'
          ? AUTH_TEXT.submitSignupContinue
          : AUTH_TEXT.submitSignupModal
        : variant === 'page'
          ? AUTH_TEXT.submitGoogleContinue
          : AUTH_TEXT.submitGoogleModal

  return (
    <>
      <AuthTabBar activeTab={tab} tabs={AUTH_TABS} onChange={props.onTabChange} />

      <form onSubmit={props.onSubmit} className="mt-4 flex flex-col gap-3.5">
        {tab === 'signup' && (
          <>
            <label className="field-label">
              <span className="field-label-text">{AUTH_TEXT.fullNameLabel}</span>
              <input
                required
                value={props.name}
                onChange={(e) => props.onNameChange(e.target.value)}
                placeholder={AUTH_TEXT.fullNamePlaceholder}
                autoComplete="name"
                className={inputCls}
              />
            </label>
            <label className="field-label">
              <span className="field-label-text">{AUTH_TEXT.roleLabel}</span>
              <select
                value={props.role}
                onChange={(e) => props.onRoleChange(e.target.value as UserRole)}
                className={inputCls}
              >
                <option value="doctor">{AUTH_TEXT.roleDoctor}</option>
                <option value="patient">{AUTH_TEXT.rolePatient}</option>
                <option value="admin">{AUTH_TEXT.roleAdmin}</option>
              </select>
            </label>
          </>
        )}

        {tab !== 'google' ? (
          <>
            <label className="field-label">
              <span className="field-label-text">{AUTH_TEXT.emailLabel}</span>
              <input
                required
                type="email"
                value={props.email}
                onChange={(e) => props.onEmailChange(e.target.value)}
                placeholder={AUTH_TEXT.emailPlaceholder}
                autoComplete="email"
                className={inputCls}
              />
            </label>
            <label className="field-label">
              <span className="field-label-text">{AUTH_TEXT.passwordLabel}</span>
              <input
                required
                type="password"
                value={props.password}
                onChange={(e) => props.onPasswordChange(e.target.value)}
                placeholder={
                  variant === 'page'
                    ? AUTH_TEXT.passwordPlaceholder
                    : AUTH_TEXT.passwordModalPlaceholder
                }
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                className={inputCls}
              />
            </label>
          </>
        ) : (
          <label className="field-label">
            <span className="field-label-text">{AUTH_TEXT.googleTokenLabel}</span>
            <textarea
              required
              rows={variant === 'page' ? 4 : 3}
              value={props.googleToken}
              onChange={(e) => props.onGoogleTokenChange(e.target.value)}
              placeholder={AUTH_TEXT.googleTokenPlaceholder}
              className={inputCls}
            />
          </label>
        )}

        {props.error && (
          <p role="alert" className="alert-error">
            {props.error}
          </p>
        )}

        <button
          type="submit"
          disabled={props.submitting}
          className={`btn-primary mt-1 ${variant === 'page' ? 'py-3 text-[14px] font-semibold rounded-[8px]' : 'py-2.5 text-[14px]'}`}
        >
          {submitLabel}
        </button>
      </form>
    </>
  )
}
