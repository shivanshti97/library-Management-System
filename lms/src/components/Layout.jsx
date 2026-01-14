import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/books', label: 'Books' },
  { to: '/issue', label: 'Issue' },
  { to: '/returns', label: 'Returns' },
  { to: '/students', label: 'Students' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-lg font-semibold text-sky-400">LibraryMS</div>
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded px-3 py-2 text-sm font-medium transition hover:text-sky-400 ${
                    isActive ? 'bg-slate-800 text-sky-300' : 'text-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-300">
              {user?.email}
              {user?.user_metadata?.role && (
                <span className="ml-2 rounded-full bg-sky-900/50 px-2 py-0.5 text-xs capitalize">
                  {user.user_metadata.role}
                </span>
              )}
            </div>
            <button onClick={handleLogout} className="rounded border border-slate-700 px-3 py-2 text-sm hover:border-slate-500">
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

