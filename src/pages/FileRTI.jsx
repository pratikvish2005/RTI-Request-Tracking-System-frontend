import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const DEPARTMENTS = ['Public Works','Health','Revenue','Education','Water Supply','Housing','Transport','Finance','Agriculture','Police']

export default function FileRTI({ addRti }) {
  const navigate  = useNavigate()
  const fileRef   = useRef()
  const [form, setForm]     = useState({ name:'Rajesh Kumar', email:'rajesh@example.com', dept:'', subject:'', desc:'', fileName:'' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [newId, setNewId]   = useState('')

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name)                          e.name    = 'Applicant name is required'
    if (!/\S+@\S+\.\S+/.test(form.email))   e.email   = 'Valid email is required'
    if (!form.dept)                          e.dept    = 'Please select a department'
    if (!form.subject || form.subject.length < 5)  e.subject = 'Subject must be at least 5 characters'
    if (!form.desc    || form.desc.length   < 20)  e.desc    = 'Description must be at least 20 characters'
    return e
  }

  const handleSubmit = ev => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    const id = 'RTI' + Date.now().toString().slice(-7)
    setTimeout(() => {
      addRti({ id, dept: form.dept, subject: form.subject, date: new Date().toISOString().slice(0, 10), status: 'Submitted', desc: form.desc })
      setNewId(id)
      setLoading(false)
    }, 1500)
  }

  const S = {
    label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 },
    input: { width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', background: '#fff', color: '#0f172a' },
    error: { fontSize: 12, color: '#dc2626', marginTop: 4 },
    group: { marginBottom: 18 },
  }

  if (newId) return (
    <div className="page-fade" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: '#f8faff' }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '48px 36px', maxWidth: 420, width: '100%', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>📬</div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 10px' }}>RTI Filed Successfully!</h2>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 20 }}>Your request has been submitted and acknowledged.</p>
        <div style={{ background: '#eef4ff', borderRadius: 12, border: '1px solid #c7d7fd', padding: '20px', marginBottom: 24 }}>
          <p style={{ fontSize: 12, color: '#6b7280', margin: '0 0 6px' }}>Your Tracking ID</p>
          <p style={{ fontSize: 24, fontWeight: 800, fontFamily: 'monospace', color: '#3750f8', margin: '0 0 6px' }}>{newId}</p>
          <p style={{ fontSize: 11, color: '#9ca3af', margin: 0 }}>Save this ID to track your request</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/track-rti')} style={{ flex: 1, padding: '11px', background: '#fff', color: '#3750f8', border: '1.5px solid #3750f8', borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Track Request</button>
          <button onClick={() => { setForm({ name:'Rajesh Kumar', email:'rajesh@example.com', dept:'', subject:'', desc:'', fileName:'' }); setErrors({}); setNewId('') }}
            style={{ flex: 1, padding: '11px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>File Another</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="page-fade" style={{ padding: '28px 32px', maxWidth: 720, margin: '0 auto' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>File RTI Request</h2>
      <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>Submit your Right to Information request under RTI Act, 2005</p>

      <form onSubmit={handleSubmit} noValidate style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
          <div style={S.group}>
            <label style={S.label}>Applicant Name *</label>
            <input style={S.input} value={form.name} onChange={set('name')} />
            {errors.name && <p style={S.error}>{errors.name}</p>}
          </div>
          <div style={S.group}>
            <label style={S.label}>Email Address *</label>
            <input type="email" style={S.input} value={form.email} onChange={set('email')} />
            {errors.email && <p style={S.error}>{errors.email}</p>}
          </div>
        </div>

        <div style={S.group}>
          <label style={S.label}>Department *</label>
          <select style={{ ...S.input, color: form.dept ? '#0f172a' : '#9ca3af' }} value={form.dept} onChange={set('dept')}>
            <option value="">-- Select Department --</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {errors.dept && <p style={S.error}>{errors.dept}</p>}
        </div>

        <div style={S.group}>
          <label style={S.label}>Subject / Title *</label>
          <input style={S.input} placeholder="Brief, descriptive title of your information request" value={form.subject} onChange={set('subject')} />
          {errors.subject && <p style={S.error}>{errors.subject}</p>}
        </div>

        <div style={S.group}>
          <label style={S.label}>Description / Details * <span style={{ color: '#9ca3af', fontWeight: 400 }}>({form.desc.length} chars)</span></label>
          <textarea rows={5} style={{ ...S.input, resize: 'vertical' }}
            placeholder="Provide clear, specific details about what information you are seeking. (minimum 20 characters)"
            value={form.desc} onChange={set('desc')} />
          {errors.desc && <p style={S.error}>{errors.desc}</p>}
        </div>

        <div style={S.group}>
          <label style={S.label}>Supporting Documents (optional)</label>
          <div onClick={() => fileRef.current?.click()} style={{ border: '2px dashed #c7d7fd', borderRadius: 10, padding: '24px', textAlign: 'center', cursor: 'pointer', background: '#f8faff', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = '#3750f8'}
            onMouseOut={e => e.currentTarget.style.borderColor = '#c7d7fd'}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📎</div>
            <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>
              {form.fileName ? `✅ ${form.fileName}` : 'Click to upload PDF, JPEG, PNG (max 5 MB)'}
            </p>
            <input ref={fileRef} type="file" style={{ display: 'none' }} accept=".pdf,.jpg,.jpeg,.png"
              onChange={e => setForm({ ...form, fileName: e.target.files[0]?.name || '' })} />
          </div>
        </div>

        <div style={{ background: '#fefce8', border: '1px solid #fde68a', borderRadius: 9, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#92400e', lineHeight: 1.6 }}>
          ℹ️ Under RTI Act 2005, you will receive a response within <strong>30 days</strong>. A filing fee of <strong>₹10</strong> may apply. BPL applicants are exempt.
        </div>

        <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: loading ? 0.7 : 1 }}>
          {loading ? 'Submitting Request...' : '📤 Submit RTI Request'}
        </button>
      </form>
    </div>
  )
}
