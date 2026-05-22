import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Dashboard({ rtis }) {
  const stats = [
    { label: 'Total Filed',   value: rtis.length,                                              bg: '#eef4ff', color: '#3750f8', icon: '📋' },
    { label: 'Submitted',     value: rtis.filter(r => r.status === 'Submitted').length,         bg: '#eef4ff', color: '#3750f8', icon: '📤' },
    { label: 'Under Review',  value: rtis.filter(r => r.status === 'Under Review').length,      bg: '#fff7ed', color: '#ea580c', icon: '🔄' },
    { label: 'Resolved',      value: rtis.filter(r => ['Responded','Closed'].includes(r.status)).length, bg: '#ecfdf5', color: '#059669', icon: '✅' },
  ]

  const notifications = [
    { icon: '✅', bg: '#ecfdf5', text: 'RTI #RTI2024001 received a response from Public Works.',      time: '2 hours ago' },
    { icon: '🔄', bg: '#fff7ed', text: 'RTI #RTI2024002 is under review by Health PIO.',             time: '1 day ago'   },
    { icon: '⏰', bg: '#eef4ff', text: 'Reminder: RTI #RTI2024003 deadline is approaching in 5 days.', time: '3 days ago' },
  ]

  const S = { th: { padding: '10px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280', background: '#f8faff', borderBottom: '1px solid #f1f5f9' } }

  return (
    <div className="page-fade" style={{ padding: '28px 32px', maxWidth: 1000, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>My Dashboard</h2>
          <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>Welcome back, Rajesh Kumar</p>
        </div>
        <Link to="/file-rti" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', background: '#3750f8', color: '#fff', borderRadius: 9, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
          + New RTI Request
        </Link>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {stats.map(({ label, value, bg, color, icon }) => (
          <div key={label} style={{ background: bg, borderRadius: 14, padding: '20px 18px', border: '1px solid #e8ecf4' }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color }}>{value}</div>
            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* RTI Table */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', overflow: 'hidden', marginBottom: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', borderBottom: '1px solid #f1f5f9' }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Recent RTI Requests</span>
          <Link to="/track-rti" style={{ fontSize: 13, color: '#3750f8', fontWeight: 600, textDecoration: 'none', border: '1px solid #c7d7fd', padding: '5px 12px', borderRadius: 7 }}>View All</Link>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['RTI ID','Department','Subject','Date Filed','Status','Action'].map(h => <th key={h} style={S.th}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rtis.slice(0, 5).map(r => (
                <tr key={r.id} style={{ borderBottom: '1px solid #f8faff', transition: 'background 0.15s' }}
                  onMouseOver={e => e.currentTarget.style.background = '#f8faff'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: 12, color: '#3750f8', fontWeight: 600 }}>{r.id}</td>
                  <td style={{ padding: '12px 16px', color: '#374151' }}>{r.dept}</td>
                  <td style={{ padding: '12px 16px', color: '#6b7280', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.subject}</td>
                  <td style={{ padding: '12px 16px', color: '#9ca3af' }}>{r.date}</td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge status={r.status} /></td>
                  <td style={{ padding: '12px 16px' }}>
                    <Link to="/track-rti" style={{ fontSize: 12, color: '#3750f8', fontWeight: 600, textDecoration: 'none' }}>Track →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notifications */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', margin: '0 0 16px' }}>Recent Notifications</h3>
        {notifications.map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: n.bg, borderRadius: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <div>
              <p style={{ fontSize: 13, color: '#374151', margin: '0 0 3px', lineHeight: 1.5 }}>{n.text}</p>
              <p style={{ fontSize: 11, color: '#9ca3af', margin: 0 }}>{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
