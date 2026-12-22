import { db, type Milestone } from './db'

function newRecord() {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    version: 1,
    syncStatus: 'pending' as const,
  }
}

export const createGoal = (title: string) =>
  db.goals.add({ ...newRecord(), title, targetDate: null, status: 'not_started' })

export const addMilestone = (goalId: string, title: string) =>
  db.milestones.add({ ...newRecord(), goalId, title, done: false })

export const toggleMilestone = (m: Milestone) =>
  db.milestones.update(m.id, {
    done: !m.done,
    updatedAt: new Date().toISOString(),
    version: m.version + 1,
    syncStatus: 'pending',
  })

export const deleteGoal = (id: string) =>
  db.goals.where('id').equals(id).modify((goal) => {
    const now = new Date().toISOString()
    goal.deletedAt = now
    goal.updatedAt = now
    goal.version += 1
    goal.syncStatus = 'pending'
  })

export const listGoals = () => db.goals.filter((g) => !g.deletedAt).toArray()

export const listMilestones = () =>
  db.milestones.filter((m) => !m.deletedAt).sortBy('createdAt')