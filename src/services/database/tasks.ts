import { db, type Task } from './db'

type NewTask = Pick<Task, 'title' | 'priority' | 'goalId' | 'dueDate'>

export function createTask(data: NewTask) {
  const now = new Date().toISOString()
  return db.tasks.add({
    ...data,
    id: crypto.randomUUID(),
    status: 'todo',
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    version: 1,
    syncStatus: 'pending',
  })
}

export function updateTask(id: string, changes: Partial<Omit<Task, 'id'>>) {
  return db.tasks.where('id').equals(id).modify((task) => {
    Object.assign(task, changes, {
      updatedAt: new Date().toISOString(),
      version: task.version + 1,
      syncStatus: 'pending',
    })
  })
}

export const deleteTask = (id: string) =>
  updateTask(id, { deletedAt: new Date().toISOString() })

export const listTasks = () =>
  db.tasks.filter((task) => !task.deletedAt).toArray()