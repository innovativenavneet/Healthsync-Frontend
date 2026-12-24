export interface TaskItem {
  id: string
  title: string
  time: string
  completed: boolean
}

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Online Consultation with Mr. Mill',
    time: '11 AM',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Online Consultation with Mr. Mill',
    time: '11 AM',
    completed: false,
  },
  {
    id: 'task-3',
    title: 'Online Consultation with Mr. Mill',
    time: '11 AM',
    completed: false,
  },
]
