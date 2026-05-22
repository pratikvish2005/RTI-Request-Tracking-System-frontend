const CONFIG = {
  'Submitted':    { bg: '#dbeafe', color: '#1e40af' },
  'Under Review': { bg: '#fef3c7', color: '#92400e' },
  'Responded':    { bg: '#d1fae5', color: '#065f46' },
  'Closed':       { bg: '#f1f5f9', color: '#475569' },
}

export default function StatusBadge({ status }) {
  const { bg, color } = CONFIG[status] || CONFIG['Submitted']
  return (
    <span style={{ display: 'inline-block', padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: bg, color }}>
      {status}
    </span>
  )
}
