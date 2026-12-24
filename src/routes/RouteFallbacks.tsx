import { Link } from 'react-router-dom'
import { ROUTE_PATHS, ROUTE_TEXT } from '../constants'
import { useAuth } from '../features/auth'

export function UnauthorizedView() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-page-bg px-4">
      <div className="card-surface max-w-[460px] p-8 text-center">
        <h1 className="m-0 font-inter text-[24px] font-bold text-navy">
          {ROUTE_TEXT.unauthorizedTitle}
        </h1>
        <p className="mt-3 mb-6 font-open-sans text-[14px] text-text-muted">
          {ROUTE_TEXT.unauthorizedDescription}
        </p>
        <Link to={ROUTE_PATHS.home} className="btn-primary inline-block no-underline">
          {ROUTE_TEXT.goHomeLabel}
        </Link>
      </div>
    </div>
  )
}

export function NotFoundView() {
  const { isAuthenticated } = useAuth()
  const target = isAuthenticated ? ROUTE_PATHS.home : ROUTE_PATHS.login
  const label = isAuthenticated ? ROUTE_TEXT.goHomeLabel : ROUTE_TEXT.goLoginLabel

  return (
    <div className="flex min-h-screen items-center justify-center bg-page-bg px-4">
      <div className="card-surface max-w-[460px] p-8 text-center">
        <h1 className="m-0 font-inter text-[24px] font-bold text-navy">
          {ROUTE_TEXT.notFoundTitle}
        </h1>
        <p className="mt-3 mb-6 font-open-sans text-[14px] text-text-muted">
          {ROUTE_TEXT.notFoundDescription}
        </p>
        <Link to={target} className="btn-primary inline-block no-underline">
          {label}
        </Link>
      </div>
    </div>
  )
}
