import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/auth'
import TenantSwitch from './TenantSwitch'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { currentUser, logout } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const isAuthPage = ['/login','/signup','/clear'].some(p => loc.pathname.startsWith(p))

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">X</div>
            <div className="font-semibold">Xeno Insights</div>
          </Link>
          {currentUser && !isAuthPage && <TenantSwitch />}
        </div>
        <div className="flex items-center gap-2">
          {!currentUser ? (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign up</Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <span className="hidden sm:inline text-slate-600 text-sm">Signed in as <b>{currentUser.email}</b></span>
              <button className="btn btn-outline" onClick={() => { logout(); nav('/login', { replace: true }) }}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
