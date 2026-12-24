import { useState } from 'react'
import { INITIAL_TASKS, type TaskItem } from '../model/appointment.model'

export function useTasksController(initialTasks: TaskItem[] = INITIAL_TASKS) {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks)

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  return { tasks, toggleTask }
}
