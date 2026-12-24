import { APP_TEXT, AUTH_TEXT } from '../../../constants'
import type { HealthCheckResponse } from '../../../shared/types'

interface AuthHealthStatusProps {
  label: string
  checking: boolean
  result: HealthCheckResponse | null
  error: string | null
  onCheck: () => void
}

export function AuthHealthStatus({
  label,
  checking,
  result,
  error,
  onCheck,
}: AuthHealthStatusProps) {
  return (
    <>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-light pt-4">
        <span className="truncate font-open-sans text-[11px] text-text-subtle">
          {label}
        </span>
        <button
          type="button"
          onClick={onCheck}
          disabled={checking}
          className="btn-secondary px-3 py-1.5 text-[12px] text-navy"
        >
          {checking ? APP_TEXT.checkingLabel : APP_TEXT.checkHealthLabel}
        </button>
      </div>
      {result && (
        <p className="alert-success mt-3">
          {result.status}: {result.message}
        </p>
      )}
      {error && <p className="alert-error mt-3">{error}</p>}
    </>
  )
}

export function AuthTabBar<T extends string>({
  activeTab,
  tabs,
  onChange,
}: {
  activeTab: T
  tabs: readonly (readonly [T, string])[]
  onChange: (tab: T) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-[8px] bg-page-bg p-1">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`cursor-pointer rounded-[6px] border-0 py-2 font-inter text-[13px] font-medium transition-colors ${
            activeTab === key
              ? 'bg-nav-blue text-white'
              : 'bg-transparent text-navy hover:bg-icon-tint'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export const AUTH_TABS = [
  ['login', AUTH_TEXT.tabLogin],
  ['signup', AUTH_TEXT.tabSignup],
  ['google', AUTH_TEXT.tabGoogle],
] as const
