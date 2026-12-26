interface LoadingDotsProps {
  label: string
  className?: string
}

export function LoadingDots({ label, className = '' }: LoadingDotsProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`loading-dots ${className}`}
    >
      <span />
      <span />
      <span />
    </span>
  )
}
