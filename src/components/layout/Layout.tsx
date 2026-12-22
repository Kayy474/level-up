import { NavLink, Outlet } from 'react-router'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/goals', label: 'Goals' },
  { to: '/knowledge', label: 'Knowledge' },
  { to: '/journal', label: 'Journal' },
  { to: '/habits', label: 'Habits' },
  { to: '/settings', label: 'Settings' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-2 py-2 ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600'}`

export default function Layout() {
  const menu = links.map((link) => (
    <NavLink key={link.to} to={link.to} end className={linkClass}>
      {link.label}
    </NavLink>
  ))

  return (
    <div className="min-h-screen md:flex">
      <nav className="hidden md:flex w-52 flex-col gap-1 border-r p-4">
        <p className="mb-4 font-bold">LEVEL UP</p>
        {menu}
      </nav>

      <main className="flex-1 p-6 pb-24 md:pb-6">
        <Outlet />
      </main>

      <nav className="md:hidden fixed inset-x-0 bottom-0 flex justify-around border-t bg-white p-1 text-xs">
        {menu}
      </nav>
    </div>
  )
}