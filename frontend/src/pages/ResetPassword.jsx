import { useState, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { AuthLayout, Spinner } from './Login'

const rules = [
  { re: /.{8,}/, label: 'At least 8 characters' },
  { re: /[A-Z]/, label: 'Uppercase letter' },
  { re: /[a-z]/, label: 'Lowercase letter' },
  { re: /\d/, label: 'Number' },
  { re: /[@$!%*?&_#]/, label: 'Special character' },
]

export default function ResetPassword() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(state?.email || '')
  const [digits, setDigits] = useState(Array(6).fill(''))
  const [newPassword, setNewPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const refs = useRef([])

  const otp = digits.join('')

  const handleDigit = (i, val) => {
    const v = val.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = v
    setDigits(next)
    if (v && i < 5) refs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus()
  }

  const handlePaste = e => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const next = [...digits]
    pasted.split('').forEach((ch, i) => { next[i] = ch })
    setDigits(next)
    refs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (otp.length < 6) { toast.error('Enter the 6-digit OTP'); return }
    const allPass = rules.every(r => r.re.test(newPassword))
    if (!allPass) { toast.error('Password does not meet requirements'); return }

    setLoading(true)
    try {
      await axios.post('/api/auth/reset-password', { email, otp, newPassword })
      toast.success('Password reset! You can now sign in.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed')
    } finally {
      setLoading(false)
    }
  }

  const passed = rules.filter(r => r.re.test(newPassword)).length
  const barColors = ['bg-red-400', 'bg-orange-400', 'bg-amber-400', 'bg-lime-500', 'bg-emerald-500']

  return (
    <AuthLayout title="Set new password" subtitle="Enter your OTP and choose a new password">
      <form onSubmit={handleSubmit} className="space-y-4">
        {!state?.email && (
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Email address</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
              className="input w-full" placeholder="you@example.com" />
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-3 text-center">OTP Code</label>
          <div className="flex gap-2 justify-center" onPaste={handlePaste}>
            {digits.map((d, i) => (
              <input key={i} ref={el => { refs.current[i] = el }}
                type="text" inputMode="numeric" maxLength={1} value={d}
                onChange={e => handleDigit(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className="w-10 h-12 text-center text-lg font-semibold font-mono border border-slate-200
                           rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                           transition-colors text-slate-800" />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">New password</label>
          <div className="relative">
            <input type={showPw ? 'text' : 'password'} required value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="input w-full pr-10" placeholder="••••••••" />
            <button type="button" onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round">
                {showPw ? <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                  : <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>}
              </svg>
            </button>
          </div>
          {newPassword && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {rules.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-200
                    ${i < passed ? barColors[passed - 1] : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
          {loading ? <Spinner /> : 'Reset password'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
