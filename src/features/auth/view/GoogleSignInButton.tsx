import { useEffect, useRef } from 'react'
import { PASTED_AUTH_TEXT } from '../../../constants'
import {
  getGoogleClientId,
  loadGoogleIdentity,
} from '../model/googleIdentity'

interface GoogleSignInButtonProps {
  disabled: boolean
  isSignup: boolean
  onCredential: (credential: string) => void
  onError: (message: string) => void
}

export function GoogleSignInButton({
  disabled,
  isSignup,
  onCredential,
  onError,
}: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const onCredentialRef = useRef(onCredential)
  const onErrorRef = useRef(onError)
  onCredentialRef.current = onCredential
  onErrorRef.current = onError

  useEffect(() => {
    const clientId = getGoogleClientId()
    const container = containerRef.current
    if (!container) return
    if (!clientId) {
      onErrorRef.current(PASTED_AUTH_TEXT.googleMissingClientId)
      return
    }

    let cancelled = false
    loadGoogleIdentity()
      .then((googleId) => {
        if (cancelled || !containerRef.current) return
        googleId.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) {
              onCredentialRef.current(response.credential)
            } else {
              onErrorRef.current(PASTED_AUTH_TEXT.googleNoCredential)
            }
          },
          ux_mode: 'popup',
          cancel_on_tap_outside: true,
        })
        containerRef.current.innerHTML = ''
        const measured = Math.round(containerRef.current.offsetWidth || 380)
        const width = Math.min(400, Math.max(200, measured))
        googleId.renderButton(containerRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: isSignup ? 'signup_with' : 'continue_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width,
        })
      })
      .catch(() => {
        if (!cancelled) onErrorRef.current(PASTED_AUTH_TEXT.googleScriptError)
      })

    return () => {
      cancelled = true
    }
  }, [isSignup])

  return (
    <div
      className={`hs-google-slot ${disabled ? 'is-disabled' : ''}`}
      aria-disabled={disabled}
    >
      <div ref={containerRef} />
    </div>
  )
}
