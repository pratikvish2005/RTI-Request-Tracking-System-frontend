const NOTIFS = [
  { icon: '✅', bg: '#ecfdf5', border: '#6ee7b7', title: 'Response received for RTI #RTI2024001', body: 'Public Works Department has responded. Road repair in Ward 5 is scheduled for January 2025.', time: '2 hours ago' },
  { icon: '🔄', bg: '#fff7ed', border: '#fdba74', title: 'RTI #RTI2024002 is under review',        body: 'Your RTI filed with Health Department is currently being reviewed by the Public Information Officer.', time: '1 day ago' },
  { icon: '⏰', bg: '#eef4ff', border: '#a5b4fc', title: 'Deadline reminder: RTI #RTI2024003',     body: 'The 30-day response deadline for your Revenue Department RTI is approaching in 5 days.', time: '3 days ago' },
  { icon: '🔒', bg: '#f8faff', border: '#e2e8f0', title: 'RTI #RTI2024004 closed',                 body: 'Your Education Department RTI has been closed. The official response was sent on October 30, 2024.', time: '9 days ago' },
]

export default function NotificationsPage() {
  return (
    <div className="page-fade" style={{ padding: '28px 32px', maxWidth: 680, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>Notifications</h2>
          <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>Stay updated on your RTI requests</p>
        </div>
        <span style={{ background: '#eef4ff', color: '#3750f8', fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>{NOTIFS.length} new</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {NOTIFS.map((n, i) => (
          <div key={i} className="page-fade" style={{ background: n.bg, border: `1px solid ${n.border}`, borderRadius: 14, padding: '18px 20px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ fontSize: 24, flexShrink: 0 }}>{n.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', margin: '0 0 6px' }}>{n.title}</p>
              <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, margin: '0 0 8px' }}>{n.body}</p>
              <p style={{ fontSize: 12, color: '#9ca3af', margin: 0 }}>{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
