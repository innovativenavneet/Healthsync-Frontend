import { useEffect, type ReactNode } from 'react'
import { APP_TEXT } from '../../constants'

interface ModalProps {
  open: boolean
  title: string
  subtitle?: string
  maxWidthClass?: string
  onClose: () => void
  children: ReactNode
}

export function Modal({
  open,
  title,
  subtitle,
  maxWidthClass = 'max-w-[540px]',
  onClose,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f4a]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[12px] border border-border-light bg-surface shadow-[0px_20px_50px_-15px_rgba(13,31,74,0.28)] ${maxWidthClass}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-light px-6 py-4">
          <div>
            <h2 className="m-0 font-inter text-[19px] font-semibold text-black">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 mb-0 font-open-sans text-[13px] text-text-muted">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={APP_TEXT.closeModalAria}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-border-row bg-surface-soft text-[16px] font-medium text-text-muted transition-colors hover:bg-pill-bg hover:text-navy"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  )
}
