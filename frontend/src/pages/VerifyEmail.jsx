import { useState, useRef } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { AuthLayout, Spinner } from './Login'

export default function VerifyEmail() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(state?.email || '')
  const [digits, setDigits] = useState(Array(6).fill(''))
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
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
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus()
    }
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
    setLoading(true)
    try {
      await axios.post('/api/auth/verify-email', { email, otp })
      toast.success('Email verified! You can now sign in.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  const resend = async () => {
    if (!email) { toast.error('Enter your email first'); return }
    setResending(true)
    try {
      await axios.post(`/api/auth/resend-otp?email=${encodeURIComponent(email)}`)
      toast.success('New OTP sent to your email')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend')
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthLayout title="Verify your email" subtitle="Enter the 6-digit code we sent you">
      <form onSubmit={handleSubmit} className="space-y-5">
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
              <input
                key={i}
                ref={el => { refs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={e => handleDigit(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className="w-10 h-12 text-center text-lg font-semibold font-mono border border-slate-200
                           rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                           transition-colors text-slate-800"
              />
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
          {loading ? <Spinner /> : 'Verify Email'}
        </button>

        <div className="text-center">
          <button type="button" onClick={resend} disabled={resending}
            className="text-sm text-slate-500 hover:text-primary-600 cursor-pointer disabled:opacity-50">
            {resending ? 'Sending…' : "Didn't receive it? Resend OTP"}
          </button>
        </div>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
