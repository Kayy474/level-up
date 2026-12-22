import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { createTask, deleteTask, listTasks, updateTask } from '../../services/database/tasks'
import { getTodaysQuote } from '../../services/database/quotes'
import type { Quote, Task } from '../../services/database/db'

const localDate = (date = new Date()) => date.toLocaleDateString('en-CA')

export default function DashboardPage() {
  const [title, setTitle] = useState('')
  const [quote, setQuote] = useState<Quote>()
  const tasks = useLiveQuery(listTasks)
  const today = localDate()

  useEffect(() => {
    getTodaysQuote().then(setQuote)
  }, [])

  // Unfinished tasks, plus the ones finished today
  const visible = (tasks ?? [])
    .filter((t) => t.status !== 'done' || localDate(new Date(t.updatedAt)) === today)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))

  const focus = visible.filter((t) => t.focusDate === today)
  const others = visible.filter((t) => t.focusDate !== today)

  function toggleFocus(task: Task) {
    if (task.focusDate === today) return updateTask(task.id, { focusDate: null })
    if (focus.length >= 3) return alert('You already have 3 focus items.')
    return updateTask(task.id, { focusDate: today })
  }

  function editTitle(task: Task) {
    const next = prompt('Edit task', task.title)?.trim()
    if (next) updateTask(task.id, { title: next })
  }

  const renderTask = (task: Task) => (
    <li key={task.id} className="flex items-center gap-3 border-b py-2">
      <input
        type="checkbox"
        checked={task.status === 'done'}
        onChange={(e) => updateTask(task.id, { status: e.target.checked ? 'done' : 'todo' })}
      />
      <button
        className={`flex-1 text-left ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}
        onClick={() => editTitle(task)}
      >
        {task.title}
      </button>
      <button className="text-amber-500" title="Focus" onClick={() => toggleFocus(task)}>
        {task.focusDate === today ? '★' : '☆'}
      </button>
      <button className="text-red-600" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  )

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Hi, Qay</h1>
      <p className="mb-4 text-slate-500">
        {new Date().toLocaleDateString('en-MY', { dateStyle: 'full' })}
      </p>

      {quote && (
        <blockquote className="mb-4 rounded bg-amber-50 p-4">
          <p className="italic">"{quote.text}"</p>
          <footer className="text-sm text-slate-500">{quote.author}</footer>
        </blockquote>
      )}

      <form
        className="flex gap-2 mb-4"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!title.trim()) return
          await createTask({
            title: title.trim(),
            priority: 'medium',
            goalId: null,
            dueDate: today,
          })
          setTitle('')
        }}
      >
        <input
          className="border rounded px-3 py-2 flex-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
        />
        <button className="bg-slate-900 text-white rounded px-4">Add</button>
      </form>

      <h2 className="font-bold">Today's focus ({focus.length}/3)</h2>
      <ul className="mb-4">{focus.map(renderTask)}</ul>

      <h2 className="font-bold">Tasks</h2>
      <ul>{others.map(renderTask)}</ul>
    </div>
  )
}