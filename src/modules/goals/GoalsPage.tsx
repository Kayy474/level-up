import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import {
  addMilestone,
  createGoal,
  deleteGoal,
  listGoals,
  listMilestones,
  toggleMilestone,
} from '../../services/database/goals'
import { createTask, listTasks } from '../../services/database/tasks'

function QuickAdd(props: { placeholder: string; onAdd: (text: string) => Promise<unknown> }) {
  const [text, setText] = useState('')

  return (
    <form
      className="flex gap-2 my-2"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!text.trim()) return
        await props.onAdd(text.trim())
        setText('')
      }}
    >
      <input
        className="border rounded px-3 py-1 flex-1"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={props.placeholder}
      />
      <button className="bg-slate-900 text-white rounded px-3">Add</button>
    </form>
  )
}

export default function GoalsPage() {
  const goals = useLiveQuery(listGoals)
  const milestones = useLiveQuery(listMilestones)
  const tasks = useLiveQuery(listTasks)

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">Goals</h1>
      <QuickAdd placeholder="New goal" onAdd={createGoal} />

      {goals?.map((goal) => {
        const steps = milestones?.filter((m) => m.goalId === goal.id) ?? []
        const done = steps.filter((m) => m.done).length
        const percent = steps.length ? Math.round((done / steps.length) * 100) : 0
        const linked = tasks?.filter((t) => t.goalId === goal.id) ?? []

        return (
          <section key={goal.id} className="border rounded p-4 mt-4">
            <div className="flex justify-between">
              <h2 className="font-bold">{goal.title}</h2>
              <button
                className="text-red-600"
                onClick={() => confirm('Delete this goal?') && deleteGoal(goal.id)}
              >
                Delete
              </button>
            </div>

            <div className="h-2 bg-slate-200 rounded my-2">
              <div className="h-2 bg-green-600 rounded" style={{ width: `${percent}%` }} />
            </div>
            <p className="text-sm text-slate-500">{percent}% of milestones done</p>

            <h3 className="mt-3 text-sm font-bold">Milestones</h3>
            {steps.map((m) => (
              <label key={m.id} className="flex gap-2 py-1">
                <input type="checkbox" checked={m.done} onChange={() => toggleMilestone(m)} />
                {m.title}
              </label>
            ))}
            <QuickAdd placeholder="New milestone" onAdd={(t) => addMilestone(goal.id, t)} />

            <h3 className="mt-3 text-sm font-bold">Tasks</h3>
            {linked.map((t) => (
              <p key={t.id}>
                {t.status === 'done' ? '✓' : '•'} {t.title}
              </p>
            ))}
            <QuickAdd
              placeholder="New task for this goal"
              onAdd={(title) =>
                createTask({ title, priority: 'medium', goalId: goal.id, dueDate: null })
              }
            />
          </section>
        )
      })}
    </div>
  )
}