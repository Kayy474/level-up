import Dexie, { type EntityTable } from 'dexie'

export interface BaseRecord {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  version: number
  syncStatus: 'pending' | 'synced'
}

export interface Task extends BaseRecord {
  title: string
  status: 'todo' | 'in_progress' | 'done' | 'on_hold'
  priority: 'high' | 'medium' | 'low'
  goalId: string | null
  dueDate: string | null
}

export const db = new Dexie('level-up') as Dexie & {
  tasks: EntityTable<Task, 'id'>
}

db.version(1).stores({
  tasks: 'id, status, goalId, dueDate, updatedAt',
})