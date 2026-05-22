import { useNavigate } from 'react-router-dom'

/* ── Stats data ── */
const STATS = [
  { icon: '📋', iconBg: '#eef4ff', iconColor: '#3750f8', value: '12,458', label: 'Total RTI Requests',  sub: 'All time'     },
  { icon: '✅', iconBg: '#ecfdf5', iconColor: '#059669', value: '8,756',  label: 'Resolved Requests',   sub: 'All time'     },
  { icon: '⏳', iconBg: '#fff7ed', iconColor: '#ea580c', value: '2,231',  label: 'Pending Requests',    sub: 'Currently'    },
  { icon: '📊', iconBg: '#f5f3ff', iconColor: '#7c3aed', value: '98%',    label: 'Average Compliance',  sub: 'This Month'   },
]

/* ── Process steps ── */
const STEPS = [
  { icon: '📝', title: 'File RTI Application', desc: 'Submit your RTI application online' },
  { icon: '🏛️', title: 'Department Review',   desc: 'Application is reviewed and processed by department' },
  { icon: '👤', title: 'Response from Officer',desc: 'Officer sends response within statutory timeline' },
  { icon: '📥', title: 'Receive & Download',   desc: 'Download response and close the request' },
]

/* ── Latest updates ── */
const UPDATES = [
  { dot: '#3750f8', title: 'System Maintenance Notice', date: '21 May 2024' },
  { dot: '#ea580c', title: 'RTI Rules Amendment 2024',  date: '15 May 2024' },
  { dot: '#059669', title: 'Public Information Manual', date: '10 May 2024' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="page-fade" style={{ background: '#f8faff' }}>

      {/* ══════════════════ HERO SECTION ══════════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, #eef4ff 0%, #f0f5ff 40%, #e8f0ff 100%)',
        minHeight: 420,
        display: 'flex',
        alignItems: 'stretch',
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Left content */}
        <div style={{ flex: 1, padding: '60px 0 60px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2, maxWidth: 520 }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.15, margin: '0 0 16px', color: '#0f172a' }}>
            <span style={{ color: '#3750f8' }}>RTI</span> Request<br />
            Tracking System
          </h1>
          <p style={{ fontSize: 17, fontWeight: 600, color: '#374151', margin: '0 0 10px', lineHeight: 1.5 }}>
            Transparent Governance Through<br />Digital Information Access
          </p>
          <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 32px', lineHeight: 1.7, maxWidth: 380 }}>
            A platform to file RTI applications, track status, receive responses, and file appeals online.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/file-rti')} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: '#3750f8', color: '#fff', border: 'none',
              padding: '13px 26px', borderRadius: 9, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 16px rgba(55,80,248,0.3)'
            }}
              onMouseOver={e => e.currentTarget.style.background = '#2b40d6'}
              onMouseOut={e => e.currentTarget.style.background = '#3750f8'}
            >
              {/* Search icon */}
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              File New RTI
            </button>

            <button onClick={() => navigate('/track-rti')} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: '#fff', color: '#1e2b7e', border: '1.5px solid #d1d5db',
              padding: '12px 24px', borderRadius: 9, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#3750f8'; e.currentTarget.style.color = '#3750f8' }}
              onMouseOut={e => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.color = '#1e2b7e' }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              Track Your Request
            </button>
          </div>
        </div>

        {/* Right: Parliament Image */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', minHeight: 380 }}>
          {/* Fade gradient on left edge */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, zIndex: 1,
            background: 'linear-gradient(to right, #eef4ff, transparent)'
          }} />
          <img
            src="/src/assets/hero.png"
            alt="Parliament of India"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
            onError={e => {
              // Fallback if image not found
              e.target.parentElement.style.background = 'linear-gradient(135deg, #c7d7fd 0%, #a5b4fc 100%)'
              e.target.style.display = 'none'
              const placeholder = document.createElement('div')
              placeholder.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:80px;">🏛️</div>'
              e.target.parentElement.appendChild(placeholder)
            }}
          />
        </div>
      </section>

      {/* ══════════════════ STATS BAR ══════════════════ */}
      <section style={{ maxWidth: 1100, margin: '-36px auto 0', padding: '0 40px', position: 'relative', zIndex: 10 }}>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
          border: '1px solid #e8ecf4',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          overflow: 'hidden',
        }}>
          {STATS.map(({ icon, iconBg, iconColor, value, label, sub }, i) => (
            <div key={label} style={{
              padding: '28px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              borderRight: i < 3 ? '1px solid #f1f5f9' : 'none',
            }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                {icon}
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginTop: 4 }}>{label}</div>
                <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════ HOW IT WORKS + LATEST UPDATES ══════════════════ */}
      <section style={{ maxWidth: 1100, margin: '40px auto', padding: '0 40px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28, alignItems: 'start' }}>

          {/* LEFT: How RTI Process Works */}
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '28px 28px 32px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#eef4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👥</div>
                <span style={{ fontSize: 17, fontWeight: 700, color: '#0f172a' }}>How RTI Process Works</span>
              </div>
              <button onClick={() => navigate('/how-it-works')} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: '#3750f8', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                View All Steps
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Steps with arrows */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, alignItems: 'start' }}>
              {STEPS.map(({ icon, title, desc }, i) => (
                <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 0 }}>
                  {/* Step */}
                  <div style={{ flex: 1, textAlign: 'center', padding: '0 6px' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#eef4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, margin: '0 auto 14px', border: '2px solid #c7d7fd' }}>
                      {icon}
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', margin: '0 0 6px', lineHeight: 1.4 }}>{title}</p>
                    <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5, margin: 0 }}>{desc}</p>
                  </div>

                  {/* Arrow between steps */}
                  {i < STEPS.length - 1 && (
                    <div style={{ paddingTop: 20, flexShrink: 0, color: '#9ca3af' }}>
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Latest Updates */}
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '28px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>Latest Updates</span>
              <button style={{ background: 'none', border: 'none', color: '#3750f8', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>View All</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {UPDATES.map(({ dot, title, date }, i) => (
                <div key={title} style={{
                  display: 'flex', gap: 14, alignItems: 'flex-start',
                  padding: '14px 0',
                  borderBottom: i < UPDATES.length - 1 ? '1px solid #f1f5f9' : 'none'
                }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: dot, flexShrink: 0, marginTop: 5 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#0f172a', margin: '0 0 4px', lineHeight: 1.4 }}>{title}</p>
                    <p style={{ fontSize: 12, color: '#9ca3af', margin: 0 }}>{date}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick action */}
            <div style={{ marginTop: 20, padding: '16px', background: '#eef4ff', borderRadius: 10, border: '1px solid #c7d7fd' }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1e2b7e', margin: '0 0 6px' }}>Quick Track RTI</p>
              <p style={{ fontSize: 12, color: '#3750f8', margin: '0 0 12px' }}>Enter your Tracking ID below</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  placeholder="RTI2024001"
                  style={{ flex: 1, padding: '8px 10px', border: '1.5px solid #c7d7fd', borderRadius: 7, fontSize: 12, fontFamily: 'monospace', outline: 'none', background: '#fff' }}
                  onFocus={e => e.target.style.borderColor = '#3750f8'}
                  onBlur={e => e.target.style.borderColor = '#c7d7fd'}
                />
                <button
                  onClick={() => navigate('/track-rti')}
                  style={{ padding: '8px 14px', background: '#3750f8', color: '#fff', border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                  Track
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════ BOTTOM CTA BANNER ══════════════════ */}
      <section style={{ background: 'linear-gradient(135deg, #1e2b7e 0%, #3750f8 100%)', padding: '48px 40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>
          Exercise Your Right to Information
        </h2>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: '0 0 28px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
          Every citizen has the right to know. File your RTI request today and hold the government accountable.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/register')}
            style={{ padding: '13px 28px', background: '#fff', color: '#1e2b7e', border: 'none', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.background = '#eef4ff'}
            onMouseOut={e => e.currentTarget.style.background = '#fff'}
          >
            Register Free
          </button>
          <button
            onClick={() => navigate('/track-rti')}
            style={{ padding: '12px 28px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 9, fontSize: 15, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = '#fff'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'}
          >
            Track a Request
          </button>
        </div>
      </section>

    </div>
  )
}
