import avatarCircle from '../../../assets/avatar-circle.svg'
import patientAvatar from '../../../assets/patient-avatar.png'
import searchFilterIcons from '../../../assets/search-filter-icons.svg'
import { APP_TEXT, PATIENT_TEXT } from '../../../constants'
import type { PatientItem } from '../model/patient.model'

interface RecentPatientsCardProps {
  patients: PatientItem[]
  searchQuery: string
  loading?: boolean
  onSearchChange: (value: string) => void
  onViewAll?: () => void
  onViewDetails?: (patient: PatientItem) => void
}

export function RecentPatientsCard({
  patients,
  searchQuery,
  loading = false,
  onSearchChange,
  onViewAll,
  onViewDetails,
}: RecentPatientsCardProps) {
  return (
    <section
      aria-labelledby="recent-patients-heading"
      className="card-patients flex min-h-[520px] w-full flex-col px-[28px] py-[24px]"
    >
      <div className="mb-[19px] flex items-center justify-between leading-normal">
        <h2 id="recent-patients-heading" className="section-heading">
          {PATIENT_TEXT.recentPatientsHeading}
        </h2>
        <button type="button" onClick={onViewAll} className="btn-link">
          {APP_TEXT.viewAllLabel}
        </button>
      </div>

      <div className="mb-[19px] flex h-[47px] w-full items-center justify-between rounded-[8px] border-[0.5px] border-text-muted bg-transparent px-[17px] focus-within:border-navy">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={PATIENT_TEXT.searchPlaceholder}
          aria-label={PATIENT_TEXT.searchAria}
          className="w-full min-w-0 border-0 bg-transparent font-open-sans text-[15px] font-normal text-black placeholder:text-text-muted focus:outline-none"
        />
        <img
          src={searchFilterIcons}
          alt=""
          width={88}
          height={29.5}
          className="ml-3 block shrink-0 max-w-none"
        />
      </div>

      <ul className="m-0 flex list-none flex-col gap-[21px] p-0">
        {loading ? (
          <li className="py-10 text-center font-open-sans text-[14px] text-text-muted">
            {PATIENT_TEXT.loadingPatients}
          </li>
        ) : patients.length === 0 ? (
          <li className="py-10 text-center font-open-sans text-[14px] text-text-muted">
            {PATIENT_TEXT.emptyPatients}
          </li>
        ) : (
          patients.map((patient) => (
            <li
              key={patient.id}
              className="flex items-center justify-between rounded-[7px] border-b-[0.5px] border-text-muted bg-surface-soft px-[16px] py-[10px]"
            >
              <div className="flex min-w-0 items-center gap-[26px]">
                <div className="relative h-[54px] w-[52px] shrink-0">
                  <img
                    src={avatarCircle}
                    alt=""
                    width={51.3776}
                    height={50.751}
                    className="block max-w-none"
                  />
                  <div className="pointer-events-none absolute top-[4.39px] left-[0.63px] h-[49.543px] w-[51.378px] overflow-hidden rounded-[40.5px]">
                    <img
                      src={patientAvatar}
                      alt={patient.name}
                      className="absolute top-[-40.63%] left-[-37.5%] size-[171.88%] max-w-none"
                    />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col gap-[3px] font-open-sans font-semibold leading-normal">
                  <span className="truncate text-[16px] text-black">
                    {patient.name}
                  </span>
                  <span className="truncate text-[12px] text-text-muted">
                    {patient.age} • {patient.gender} • {patient.condition}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onViewDetails?.(patient)}
                className="ml-3 shrink-0 cursor-pointer rounded-[4px] border-[0.5px] border-navy bg-pill-bg px-[11px] py-[8px] font-open-sans text-[10px] font-semibold leading-normal whitespace-nowrap text-navy transition-colors hover:bg-icon-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {PATIENT_TEXT.viewDetailsLabel}
              </button>
            </li>
          ))
        )}
      </ul>
    </section>
  )
}
