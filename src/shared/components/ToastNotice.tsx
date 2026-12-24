interface ToastNoticeProps {
  message: string | null
}

export function ToastNotice({ message }: ToastNoticeProps) {
  if (!message) return null
  return (
    <div role="status" aria-live="polite" className="toast-notice">
      {message}
    </div>
  )
}
