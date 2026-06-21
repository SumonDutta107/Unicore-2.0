import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { AuthLayout, Spinner } from './Login'

const rules = [
  { re: /.{8,}/, label: 'At least 8 characters' },
  { re: /[A-Z]/, label: 'One uppercase letter' },
  { re: /[a-z]/, label: 'One lowercase letter' },
  { re: /\d/, label: 'One number' },
  { re: /[@$!%*?&_#]/, label: 'One special character (@$!%*?&_#)' },
]

function PasswordStrength({ password }) {
  if (!password) return null
  const passed = rules.filter(r => r.re.test(password)).length
  const colors = ['bg-red-400', 'bg-orange-400', 'bg-amber-400', 'bg-lime-500', 'bg-emerald-500']
  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {rules.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-200
            ${i < passed ? colors[passed - 1] : 'bg-slate-200'}`} />
        ))}
      </div>
      <ul className="space-y-0.5">
        {rules.map(r => (
          <li key={r.label} className={`text-[11px] flex items-center gap-1.5
            ${r.re.test(password) ? 'text-emerald-600' : 'text-slate-400'}`}>
            <span>{r.re.test(password) ? '✓' : '○'}</span>
            {r.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    const allPass = rules.every(r => r.re.test(form.password))
    if (!allPass) {
      toast.error('Password does not meet requirements')
      return
    }
    setLoading(true)
    try {
      await axios.post('/api/auth/register', form)
      toast.success('Account created! Check your email for the OTP.')
      navigate('/verify-email', { state: { email: form.email } })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Join Unicore Campus Management">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">First name</label>
            <input name="firstName" required value={form.firstName} onChange={handleChange}
              className="input w-full" placeholder="John" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Last name</label>
            <input name="lastName" required value={form.lastName} onChange={handleChange}
              className="input w-full" placeholder="Doe" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Email address</label>
          <input name="email" type="email" required value={form.email} onChange={handleChange}
            className="input w-full" placeholder="you@example.com" />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Password</label>
          <div className="relative">
            <input name="password" type={showPw ? 'text' : 'password'} required
              value={form.password} onChange={handleChange}
              className="input w-full pr-10" placeholder="••••••••" />
            <button type="button" onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {showPw
                  ? <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                  : <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                }
              </svg>
            </button>
          </div>
          <PasswordStrength password={form.password} />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
          {loading ? <Spinner /> : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
