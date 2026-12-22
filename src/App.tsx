import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { createTask, deleteTask, listTasks } from './services/database/tasks'

export default function App() {
  const [title, setTitle] = useState('')
  const tasks = useLiveQuery(listTasks)

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">LEVEL UP</h1>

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
    </main>
  )
}