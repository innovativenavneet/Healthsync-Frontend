import consultationsIllustration from '../../../assets/consultations-illustration.png'
import onehealthLogo from '../../../assets/onehealth-logo.png'
import { APP_TEXT, AUTH_TEXT } from '../../../constants'

export function AuthBrandPanel() {
  return (
    <div className="flex flex-col justify-between bg-pill-bg px-8 py-9 lg:px-11 lg:py-11">
      <div>
        <div className="h-[58px] w-[177px]">
          <img
            src={onehealthLogo}
            alt={APP_TEXT.brandAlt}
            className="size-full object-cover"
          />
        </div>
        <h1 className="mt-8 mb-0 font-inter text-[28px] leading-[1.25] font-bold text-navy">
          {AUTH_TEXT.welcomeTitle}
        </h1>
        <p className="mt-3 mb-0 max-w-[380px] font-open-sans text-[14px] leading-[1.6] text-text-muted">
          {AUTH_TEXT.welcomeDescription}
        </p>
      </div>

      <div className="my-6 flex justify-center">
        <img
          src={consultationsIllustration}
          alt={AUTH_TEXT.illustrationAlt}
          className="h-[200px] w-auto object-contain opacity-90 lg:h-[220px]"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {AUTH_TEXT.roleSummaryCards.map((item) => (
          <div
            key={item.role}
            className="rounded-[8px] border border-border-light bg-surface px-3 py-2.5 text-center"
          >
            <p className="m-0 font-inter text-[13px] font-semibold text-navy">
              {item.role}
            </p>
            <p className="mt-0.5 mb-0 font-open-sans text-[11px] text-text-muted">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
