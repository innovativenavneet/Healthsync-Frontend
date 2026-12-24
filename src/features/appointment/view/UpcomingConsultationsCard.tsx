import consultationsIllustration from '../../../assets/consultations-illustration.png'
import { APPOINTMENT_TEXT } from '../../../constants'

export function UpcomingConsultationsCard() {
  return (
    <section
      aria-labelledby="upcoming-consultations-heading"
      className="card-surface relative h-[226px] w-full overflow-hidden px-[27px] pt-[24px]"
    >
      <h2 id="upcoming-consultations-heading" className="section-heading">
        {APPOINTMENT_TEXT.upcomingHeading}
      </h2>
      <div className="pointer-events-none absolute top-[30px] left-1/2 h-[194px] w-[290px] -translate-x-[calc(50%-14.5px)]">
        <img
          src={consultationsIllustration}
          alt={APPOINTMENT_TEXT.upcomingIllustrationAlt}
          className="size-full object-cover opacity-60"
        />
      </div>
    </section>
  )
}
