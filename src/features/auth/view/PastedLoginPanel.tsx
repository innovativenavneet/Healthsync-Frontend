import { useState } from 'react'
import { PASTED_AUTH_TEXT } from '../../../constants'
import onehealthLogo from '../../../assets/onehealth-logo.png'
import type { useAuthFormController } from '../controller/useAuthFormController'
import { GoogleSignInButton } from './GoogleSignInButton'

type AuthController = ReturnType<typeof useAuthFormController>

interface PastedLoginPanelProps {
  ctrl: AuthController
}

export function PastedLoginPanel({ ctrl }: PastedLoginPanelProps) {
  const [show, setShow] = useState(false)
  const signup = ctrl.tab === 'signup'

  return (
    <div className="hs-box">
      <img src={onehealthLogo} alt={PASTED_AUTH_TEXT.logoAlt} className="hs-logo" />
      <h2>{signup ? PASTED_AUTH_TEXT.signupHeading : PASTED_AUTH_TEXT.loginHeading}</h2>

      <div className={`hs-tabs ${signup ? 'right' : ''}`}>
        {(
          [
            ['login', PASTED_AUTH_TEXT.loginTab],
            ['signup', PASTED_AUTH_TEXT.signupTab],
          ] as const
        ).map(([id, text]) => (
          <button
            key={id}
            type="button"
            aria-pressed={ctrl.tab === id}
            onClick={() => ctrl.handleTabChange(id)}
          >
            {text}
          </button>
        ))}
      </div>

      <form onSubmit={ctrl.handleSubmit}>
        {signup && (
          <label className="hs-field">
            <span>{PASTED_AUTH_TEXT.nameLabel}</span>
            <input
              type="text"
              autoComplete="name"
              required
              value={ctrl.name}
              onChange={(event) => ctrl.setName(event.target.value)}
            />
          </label>
        )}
        <label className="hs-field">
          <span>{PASTED_AUTH_TEXT.emailLabel}</span>
          <input
            type="email"
            autoComplete="email"
            required
            value={ctrl.email}
            onChange={(event) => ctrl.setEmail(event.target.value)}
          />
        </label>
        <div className="hs-pass">
          <label className="hs-field">
            <span>{PASTED_AUTH_TEXT.passwordLabel}</span>
            <input
              type={show ? 'text' : 'password'}
              autoComplete={signup ? 'new-password' : 'current-password'}
              required
              value={ctrl.password}
              minLength={signup ? 8 : undefined}
              onChange={(event) => ctrl.setPassword(event.target.value)}
            />
          </label>
          <button type="button" onClick={() => setShow(!show)}>
            {show ? PASTED_AUTH_TEXT.hidePassword : PASTED_AUTH_TEXT.showPassword}
          </button>
        </div>
        {ctrl.error && (
          <div className="hs-error" role="alert">
            {ctrl.error}
          </div>
        )}
        <button className="hs-primary" disabled={ctrl.submitting}>
          {ctrl.submitting
            ? PASTED_AUTH_TEXT.connecting
            : signup
              ? PASTED_AUTH_TEXT.signupSubmit
              : PASTED_AUTH_TEXT.loginSubmit}
        </button>
      </form>

      <GoogleSignInButton
        disabled={ctrl.submitting}
        isSignup={signup}
        onCredential={(credential) => void ctrl.handleGoogleCredential(credential)}
        onError={(message) => ctrl.setError(message)}
      />

      <div className="hs-health">
        <button
          type="button"
          disabled={ctrl.checkingHealth}
          onClick={() => void ctrl.handleCheckHealth()}
        >
          {ctrl.checkingHealth ? PASTED_AUTH_TEXT.checkingHealth : PASTED_AUTH_TEXT.healthCheck}
        </button>
        <span role="status">
          {ctrl.healthError || (ctrl.healthResult ? PASTED_AUTH_TEXT.serverRunning : '')}
        </span>
      </div>
    </div>
  )
}
