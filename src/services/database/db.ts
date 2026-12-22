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
  focusDate?: string | null
}

export interface Quote {
  id: string
  text: string
  author: string
}

export interface DailyQuote {
  date: string
  quoteId: string
}

export const db = new Dexie('level-up') as Dexie & {
  tasks: EntityTable<Task, 'id'>
}

export const quoteDb = db as typeof db & {
  quotes: EntityTable<Quote, 'id'>
  dailyQuotes: EntityTable<DailyQuote, 'date'>
}

db.version(1).stores({
  tasks: 'id, status, goalId, dueDate, updatedAt',
})

db.version(2).stores({
  quotes: 'id',
  dailyQuotes: 'date',
})