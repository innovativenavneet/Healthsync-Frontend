import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { APP_TEXT, CHAT_TEXT, ROUTE_PATHS, TOAST_DURATION_MS } from '../../../constants'
import { Navbar, ToastNotice } from '../../../shared/components'
import { AuthModal, useAuth } from '../../auth'
import { useChatController } from '../controller/useAideController'
import { useEmailController } from '../controller/useEmailController'
import { EmailFormPanel } from './EmailFormPanel'

export function ChatView() {
  const navigate = useNavigate()
  const { role, isPatientRole, isAuthModalOpen, closeAuthModal } =
    useAuth()
  const chat = useChatController()
  const [notice, setNotice] = useState<string | null>(null)

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((curr) => (curr === message ? null : curr)),
      TOAST_DURATION_MS,
    )
  }

  const email = useEmailController(!isPatientRole, null, showNotice)

  return (
    <div className="page-shell">
      <Navbar
        role={role}
        onProfileClick={() => navigate(ROUTE_PATHS.profile)}
        onNotificationClick={() => showNotice(APP_TEXT.noNewNotifications)}
      />

      <main className="page-container">
        <div className="mb-6">
          <h1 className="m-0 font-inter text-[24px] font-bold text-navy">
            {CHAT_TEXT.pageTitle}
          </h1>
          <p className="mt-1 mb-0 font-open-sans text-[14px] text-text-muted">
            {CHAT_TEXT.pageSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          <section className="card-surface flex min-h-[460px] flex-col p-6">
            <div className="mb-4 border-b border-border-light pb-3">
              <h2 className="section-heading">{CHAT_TEXT.aidePanelTitle}</h2>
              <p className="mt-1 mb-0 font-open-sans text-[13px] text-text-muted">
                {CHAT_TEXT.aidePanelSubtitle}
              </p>
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
              {chat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] rounded-[10px] px-3.5 py-2.5 font-open-sans text-[13px] ${
                    msg.sender === 'user'
                      ? 'self-end bg-navy text-white'
                      : 'self-start bg-pill-bg text-black border border-border-light'
                  }`}
                >
                  <p className="m-0">{msg.text}</p>
                  <span
                    className={`mt-1 block text-[10px] ${
                      msg.sender === 'user' ? 'text-white/75' : 'text-text-subtle'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={chat.handleSend} className="mt-4 flex gap-2">
              <input
                value={chat.draft}
                onChange={(e) => chat.setDraft(e.target.value)}
                placeholder={CHAT_TEXT.aideInputPlaceholder}
                className="input-field"
              />
              <button type="submit" className="btn-primary shrink-0">
                {CHAT_TEXT.aideSendLabel}
              </button>
            </form>
          </section>

          <section className="card-surface flex flex-col p-6">
            <div className="mb-4 border-b border-border-light pb-3">
              <h2 className="section-heading">{CHAT_TEXT.emailModalTitle}</h2>
              <p className="mt-1 mb-0 font-open-sans text-[13px] text-text-muted">
                {CHAT_TEXT.emailModalSubtitle}
              </p>
            </div>

            {isPatientRole ? (
              <p className="m-0 rounded-[8px] border border-border-light bg-pill-bg p-4 font-open-sans text-[13px] text-navy">
                {CHAT_TEXT.patientEmailRestrictedNote}
              </p>
            ) : (
              <EmailFormPanel
                patients={email.patients}
                selectedPatient={email.selectedPatient}
                patientId={email.patientId}
                subject={email.subject}
                message={email.message}
                loadingPatients={email.loadingPatients}
                sending={email.sending}
                error={email.error}
                onPatientChange={email.setPatientId}
                onSubjectChange={email.setSubject}
                onMessageChange={email.setMessage}
                onSubmit={email.handleSubmit}
              />
            )}
          </section>
        </div>
      </main>

      <AuthModal
        open={isAuthModalOpen}
        onClose={closeAuthModal}
        onAuthenticated={showNotice}
      />
      <ToastNotice message={notice} />
    </div>
  )
}
