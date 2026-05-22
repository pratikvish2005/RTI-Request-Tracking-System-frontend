import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage({ setIsLoggedIn }) {
  const navigate = useNavigate()
  const [form, setForm]     = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email)                           e.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email    = 'Enter a valid email'
    if (!form.password)                        e.password = 'Password is required'
    else if (form.password.length < 6)         e.password = 'Minimum 6 characters'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); setIsLoggedIn(true); navigate('/dashboard') }, 1400)
  }

  const S = {
    page:    { minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px', background: '#f8faff' },
    card:    { background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '36px 32px', width: '100%', maxWidth: 420, boxShadow: '0 4px 24px rgba(0,0,0,0.07)' },
    label:   { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 },
    input:   { width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff', color: '#0f172a', marginBottom: 4 },
    error:   { fontSize: 12, color: '#dc2626', marginBottom: 10 },
    btn:     { width: '100%', padding: '12px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 6, transition: 'background 0.2s' },
  }

  return (
    <div className="page-fade" style={S.page}>
      <div style={S.card}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="emblem" style={{ width: 44, height: 44, marginBottom: 12 }} onError={e => e.target.style.display = 'none'} />
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Citizen Login</h2>
          <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>Sign in to access your RTI dashboard</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: 14 }}>
            <label style={S.label}>Email Address</label>
            <input style={S.input} type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p style={S.error}>{errors.email}</p>}
          </div>

          <div style={{ marginBottom: 6 }}>
            <label style={S.label}>Password</label>
            <input style={S.input} type="password" placeholder="Enter your password"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            {errors.password && <p style={S.error}>{errors.password}</p>}
          </div>

          <div style={{ textAlign: 'right', marginBottom: 18 }}>
            <button type="button" style={{ background: 'none', border: 'none', color: '#3750f8', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Forgot password?</button>
          </div>

          <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 14, color: '#6b7280', marginTop: 20 }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#3750f8', fontWeight: 700, textDecoration: 'none' }}>Register</Link>
        </p>
        <p style={{ textAlign: 'center', fontSize: 12, color: '#9ca3af', marginTop: 8 }}>
          Demo: any valid email + 6-char password
        </p>
      </div>
    </div>
  )
}
