import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../state/auth'
import Card from '../../ui/Card'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('demo@xeno.app')
  const [password, setPassword] = useState('demo123')
  const [err, setErr] = useState<string | null>(null)
  const nav = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    try { await login(email, password); nav('/', { replace: true }) }
    catch (e: any) { setErr(e.message || 'Login failed') }
  }
  return (
    <div className="container max-w-md mt-16">
      <Card title="Welcome back" subtitle="Sign in with your email">
        <form onSubmit={submit} className="space-y-3">
          <div><label className="label">Email</label><input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></div>
          <div><label className="label">Password</label><input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" /></div>
          {err && <div className="text-rose-600 text-sm">{err}</div>}
          <button className="btn btn-primary w-full">Sign in</button>
        </form>
        <div className="text-sm text-slate-600 mt-3">No account? <Link to="/signup" className="text-sky-600 hover:underline">Sign up</Link></div>
      </Card>
    </div>
  )
}
