import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const FIELDS = [
  { key: 'name',     label: 'Full Name',                type: 'text',     placeholder: 'Rajesh Kumar'       },
  { key: 'email',    label: 'Email Address',            type: 'email',    placeholder: 'rajesh@example.com' },
  { key: 'phone',    label: 'Mobile Number',            type: 'tel',      placeholder: '9876543210'         },
  { key: 'aadhaar',  label: 'Aadhaar (optional)',       type: 'text',     placeholder: 'XXXX XXXX XXXX'     },
  { key: 'password', label: 'Password',                 type: 'password', placeholder: 'Min 6 characters'   },
  { key: 'confirm',  label: 'Confirm Password',         type: 'password', placeholder: 'Re-enter password'  },
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm]     = useState({ name:'', email:'', phone:'', aadhaar:'', password:'', confirm:'' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name || form.name.length < 2)             e.name     = 'Full name required'
    if (!/\S+@\S+\.\S+/.test(form.email))               e.email    = 'Valid email required'
    if (!/^\d{10}$/.test(form.phone))                   e.phone    = '10-digit mobile number required'
    if (!form.password || form.password.length < 6)     e.password = 'Minimum 6 characters'
    if (form.password !== form.confirm)                 e.confirm  = 'Passwords do not match'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); setSuccess(true) }, 1200)
  }

  const S = {
    label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 },
    input: { width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff', color: '#0f172a', marginBottom: 2 },
    error: { fontSize: 12, color: '#dc2626', marginBottom: 6 },
  }

  if (success) return (
    <div className="page-fade" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: '#f8faff' }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '48px 36px', maxWidth: 380, width: '100%', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>Registration Successful!</h2>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24, lineHeight: 1.7 }}>Your account has been created. You can now login and file RTI requests.</p>
        <button onClick={() => navigate('/login')} style={{ width: '100%', padding: '12px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
          Proceed to Login
        </button>
      </div>
    </div>
  )

  return (
    <div className="page-fade" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px', background: '#f8faff' }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '32px', width: '100%', maxWidth: 480, boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Create Account</h2>
        <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>Register to file and track RTI requests online</p>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            {FIELDS.map(({ key, label, type, placeholder }) => (
              <div key={key} style={{ marginBottom: 10 }}>
                <label style={S.label}>{label}</label>
                <input style={S.input} type={type} placeholder={placeholder}
                  value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
                {errors[key] && <p style={S.error}>{errors[key]}</p>}
              </div>
            ))}
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 10, opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 14, color: '#6b7280', marginTop: 16 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#3750f8', fontWeight: 700, textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  )
}
