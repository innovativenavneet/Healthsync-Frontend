import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import navUnderline from '../../assets/nav-underline.svg'
import notificationBell from '../../assets/notification-bell.png'
import onehealthLogo from '../../assets/onehealth-logo.png'
import profileIcon from '../../assets/profile-icon.svg'
import { APP_TEXT, NAV_LABELS, ROLE_ALLOWED_ROUTES, ROUTE_PATHS } from '../../constants'
import type { UserRole } from '../types'

interface NavbarProps {
  role?: UserRole | string | null
  onProfileClick?: () => void
  onNotificationClick?: () => void
}

const NAV_ITEMS = [
  { key: 'home', path: ROUTE_PATHS.home, label: NAV_LABELS.home },
  { key: 'dashboard', path: ROUTE_PATHS.dashboard, label: NAV_LABELS.dashboard },
  { key: 'appointments', path: ROUTE_PATHS.appointments, label: NAV_LABELS.appointments },
  { key: 'chat', path: ROUTE_PATHS.chat, label: NAV_LABELS.chat },
] as const

export function Navbar({ role, onProfileClick, onNotificationClick }: NavbarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const profileActive = location.pathname === ROUTE_PATHS.profile
  const normalizedRole = (role || '').toLowerCase() as UserRole

  const visibleItems = NAV_ITEMS.filter((item) => {
    const allowed = ROLE_ALLOWED_ROUTES[item.key]
    return !allowed || !normalizedRole || allowed.includes(normalizedRole)
  })

  return (
    <header className="sticky top-0 z-30 h-[93px] w-full border-b border-border-header bg-page-bg/85 backdrop-blur-[23.15px]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-[75px]">
        <button
          type="button"
          onClick={() => navigate(ROUTE_PATHS.home)}
          className="relative h-[58px] w-[177px] shrink-0 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          aria-label={APP_TEXT.brandHomeAria}
        >
          <img
            src={onehealthLogo}
            alt={APP_TEXT.brandAlt}
            className="h-full w-full object-cover"
          />
        </button>

        <nav
          aria-label={APP_TEXT.primaryNavAria}
          className="hidden items-center justify-center gap-[40px] rounded-[6px] bg-nav-blue px-[36px] py-[10px] md:flex"
        >
          {visibleItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              className="relative flex flex-col items-center font-albert text-[16px] leading-normal text-white no-underline transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={
                      isActive
                        ? 'text-center font-black whitespace-nowrap'
                        : 'whitespace-nowrap font-medium'
                    }
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <img
                      src={navUnderline}
                      alt=""
                      width={48}
                      height={1}
                      className="pointer-events-none absolute -bottom-[3px] left-1/2 -translate-x-1/2"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-[24px]">
          <button
            type="button"
            onClick={onProfileClick}
            className={`flex size-[30px] cursor-pointer items-center justify-center overflow-hidden rounded-full p-0 transition-all hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${profileActive ? 'border-2 border-navy bg-icon-tint shadow-[0_0_0_4px_rgba(22,55,96,0.16)]' : 'border-0 bg-transparent'}`}
            aria-label={APP_TEXT.profileAria}
            aria-current={profileActive ? 'page' : undefined}
          >
            <img src={profileIcon} alt="" width={30} height={30} />
          </button>
          <button
            type="button"
            onClick={onNotificationClick}
            className="flex size-[30px] cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            aria-label={APP_TEXT.notificationsAria}
          >
            <img src={notificationBell} alt="" className="size-[30px] object-contain" />
          </button>
        </div>
      </div>
    </header>
  )
}
