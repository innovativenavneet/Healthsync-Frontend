import { APP_TEXT, APPOINTMENT_TEXT } from '../../../constants'
import type { TaskItem } from '../model/appointment.model'

interface TasksCardProps {
  tasks: TaskItem[]
  loading?: boolean
  onToggleTask: (id: string) => void
  onViewAll?: () => void
}

export function TasksCard({
  tasks,
  loading = false,
  onToggleTask,
  onViewAll,
}: TasksCardProps) {
  return (
    <section
      aria-labelledby="todays-tasks-heading"
      className="card-surface flex min-h-[279px] w-full flex-1 flex-col rounded-[7px] px-[27px] pt-[21px] pb-[22px]"
    >
      <div className="mb-[12px] flex items-center justify-between leading-normal">
        <h2 id="todays-tasks-heading" className="section-heading">
          {APPOINTMENT_TEXT.todaysTasksHeading}
        </h2>
        <button type="button" onClick={onViewAll} className="btn-link">
          {APP_TEXT.viewAllLabel}
        </button>
      </div>

      {loading && tasks.length === 0 ? (
        <p className="py-10 text-center font-open-sans text-[14px] text-text-muted">
          {APPOINTMENT_TEXT.loadingConsultationsText}
        </p>
      ) : tasks.length === 0 ? (
        <p className="py-10 text-center font-open-sans text-[14px] text-text-muted">
          {APPOINTMENT_TEXT.todaysTasksEmptyText}
        </p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-[12px] p-0">
          {tasks.map((task) => (
            <li key={task.id}>
              <label className="flex h-[53px] w-full cursor-pointer items-center justify-between rounded-[7px] border border-border-row bg-surface-soft px-[19px] transition-colors hover:bg-pill-bg/50">
                <span className="flex min-w-0 items-center gap-[17px]">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="flex size-[21px] shrink-0 items-center justify-center rounded-[4px] border-[0.5px] border-navy bg-white transition-colors peer-checked:bg-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy"
                  >
                    {task.completed && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path
                          d="M1 4.5L4.5 8L11 1"
                          stroke="white"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span
                    className={`truncate font-open-sans text-[15px] font-semibold leading-normal text-black transition-opacity ${
                      task.completed ? 'line-through opacity-55' : ''
                    }`}
                  >
                    {task.title}
                  </span>
                </span>
                <span className="ml-3 font-open-sans text-[13px] font-normal whitespace-nowrap text-text-subtle">
                  {task.time}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
