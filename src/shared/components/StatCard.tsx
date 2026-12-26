import chevronRight from '../../assets/chevron-right.svg'
import { LoadingDots } from './LoadingDots'

interface StatCardProps {
  label: string
  value: number | string
  iconSrc: string
  iconWidth: number
  iconHeight: number
  onClick?: () => void
  loading?: boolean
}

export function StatCard({
  label,
  value,
  iconSrc,
  iconWidth,
  iconHeight,
  onClick,
  loading = false,
}: StatCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="card-stat flex w-full cursor-pointer items-center justify-between overflow-hidden px-[22px] py-[16px] text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      <div className="flex items-center gap-[36px]">
        <div className="flex h-[53px] w-[60px] shrink-0 items-center justify-center rounded-[5px] bg-icon-tint">
          <img
            src={iconSrc}
            alt=""
            width={iconWidth}
            height={iconHeight}
            className="block max-w-none"
          />
        </div>
        <div className="flex flex-col leading-normal">
          <span className="font-inter text-[16px] font-medium whitespace-nowrap text-black">
            {label}
          </span>
          <span className="mt-[4px] font-inter text-[22px] font-semibold text-black">
            {loading ? <LoadingDots label={label} /> : value}
          </span>
        </div>
      </div>
      <div className="flex size-[14.036px] shrink-0 items-center justify-center">
        <div className="-rotate-45 -scale-y-100">
          <img
            src={chevronRight}
            alt=""
            width={11.8497}
            height={12.0158}
            className="block max-w-none"
          />
        </div>
      </div>
    </button>
  )
}
