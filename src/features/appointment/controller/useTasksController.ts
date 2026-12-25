import { useMemo, useState } from 'react'
import type { ConsultationRecord } from '../../../shared/types'
import { mapConsultationsToTasks, type TaskItem } from '../model/appointment.model'

export function useTasksController(
  consultations: ConsultationRecord[],
  isPatientRole = false,
) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})

  const tasks = useMemo<TaskItem[]>(() => {
    return mapConsultationsToTasks(consultations, isPatientRole).map((task) => ({
      ...task,
      completed: task.id in overrides ? overrides[task.id] : task.completed,
    }))
  }, [consultations, isPatientRole, overrides])

  const toggleTask = (id: string) => {
    const current = tasks.find((task) => task.id === id)
    if (!current) return
    setOverrides((prev) => ({ ...prev, [id]: !current.completed }))
  }

  return { tasks, toggleTask }
}
