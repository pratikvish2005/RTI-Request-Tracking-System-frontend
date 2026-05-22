import { useState } from 'react'
import StatusBadge from '../components/StatusBadge.jsx'

const STATUS_STEPS = ['Submitted', 'Under Review', 'Responded', 'Closed']
const STEP_DESC = {
  'Submitted':    'Application received and unique tracking ID assigned',
  'Under Review': 'Request assigned to the concerned Public Information Officer',
  'Responded':    'Official response prepared and dispatched to the applicant',
  'Closed':       'RTI case closed after response / deemed refusal period',
}

export default function TrackRTI({ rtis }) {
  const [input, setInput]     = useState('')
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const search = ev => {
    ev.preventDefault()
    if (!input.trim()) return
    setLoading(true); setResult(null); setNotFound(false)
    setTimeout(() => {
      const found = rtis.find(r => r.id.toLowerCase() === input.trim().toLowerCase())
      setLoading(false)
      found ? setResult(found) : setNotFound(true)
    }, 900)
  }

  const stepIdx = s => STATUS_STEPS.indexOf(s)

  return (
    <div className="page-fade" style={{ padding: '28px 32px', maxWidth: 680, margin: '0 auto' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Track RTI Request</h2>
      <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>Enter your Tracking ID to check the current status of your request</p>

      {/* Search box */}
      <form onSubmit={search} style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '24px', marginBottom: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>RTI Tracking ID</label>
        <div style={{ display: 'flex', gap: 10 }}>
          <input style={{ flex: 1, padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'monospace', background: '#fff', color: '#0f172a' }}
            placeholder="e.g. RTI2024001" value={input} onChange={e => setInput(e.target.value)} />
          <button type="submit" disabled={loading} style={{ padding: '10px 20px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, opacity: loading ? 0.7 : 1 }}>
            🔍 {loading ? 'Searching...' : 'Track'}
          </button>
        </div>
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 8 }}>Try: RTI2024001 · RTI2024002 · RTI2024003 · RTI2024004</p>
      </form>

      {/* Not found */}
      {notFound && (
        <div className="page-fade" style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '48px 24px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🔎</div>
          <p style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>No record found</p>
          <p style={{ fontSize: 14, color: '#6b7280' }}>No RTI found for "<span style={{ fontFamily: 'monospace' }}>{input}</span>". Please check the ID.</p>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="page-fade">
          {/* Details card */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '24px', marginBottom: 16, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <p style={{ fontFamily: 'monospace', fontSize: 13, color: '#3750f8', fontWeight: 700, margin: '0 0 6px' }}>{result.id}</p>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: 0 }}>{result.subject}</p>
              </div>
              <StatusBadge status={result.status} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
              {[{l:'Department',v:result.dept},{l:'Date Filed',v:result.date},{l:'Applicant',v:'Rajesh Kumar'},{l:'Response Due',v:'30 days from filing'}].map(({l,v}) => (
                <div key={l}>
                  <p style={{ fontSize: 11, color: '#9ca3af', margin: '0 0 3px', fontWeight: 600 }}>{l}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', margin: 0 }}>{v}</p>
                </div>
              ))}
            </div>
            {result.desc && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
                <p style={{ fontSize: 11, color: '#9ca3af', margin: '0 0 6px', fontWeight: 600 }}>Description</p>
                <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{result.desc}</p>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', margin: '0 0 20px' }}>Status Timeline</h3>
            {STATUS_STEPS.map((step, i) => {
              const active  = i <= stepIdx(result.status)
              const current = step === result.status
              const last    = i === STATUS_STEPS.length - 1
              return (
                <div key={step} style={{ display: 'flex', gap: 14 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2.5px solid ${active ? '#3750f8' : '#d1d5db'}`, background: active ? '#3750f8' : '#fff', flexShrink: 0, marginTop: 2, transition: 'all 0.2s' }} />
                    {!last && <div style={{ width: 2, flex: 1, background: active ? '#3750f8' : '#e5e7eb', margin: '4px 0', minHeight: 40 }} />}
                  </div>
                  <div style={{ paddingBottom: last ? 0 : 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 14, fontWeight: current ? 700 : 500, color: active ? '#0f172a' : '#9ca3af' }}>{step}</span>
                      {current && <span style={{ background: '#eef4ff', color: '#3750f8', fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20 }}>Current</span>}
                      {!active && <span style={{ fontSize: 11, color: '#d1d5db' }}>Pending</span>}
                    </div>
                    <p style={{ fontSize: 12, color: active ? '#6b7280' : '#d1d5db', margin: '3px 0 0', lineHeight: 1.5 }}>{STEP_DESC[step]}</p>
                    {current && i > 0 && <p style={{ fontSize: 11, color: '#3750f8', margin: '4px 0 0', fontWeight: 600 }}>Last updated: {result.date}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
