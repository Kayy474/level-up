import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { createTask, deleteTask, listTasks } from '../../services/database/tasks'
import { getTodaysQuote } from '../../services/database/quotes'
import type { Quote } from '../../services/database/db'

export default function DashboardPage() {
  const [title, setTitle] = useState('')
  const tasks = useLiveQuery(listTasks)
  const [quote, setQuote] = useState<Quote>()

  useEffect(() => {
    getTodaysQuote().then(setQuote)
  }, [])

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
            dueDate: null,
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

      <ul>
        {tasks?.map((task) => (
          <li key={task.id} className="flex justify-between border-b py-2">
            {task.title}
            <button className="text-red-600" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}