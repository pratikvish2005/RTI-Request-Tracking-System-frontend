import { NavLink } from 'react-router-dom'

export default function Sidebar({ user }) {
  const CITIZEN_LINKS = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/create-request', label: 'File Request' },
    { to: '/my-requests', label: 'My Requests' },
    { to: '/track-request', label: 'Track Status' },
    { to: '/notifications', label: 'Notifications' },
    { to: '/appeals', label: 'Appeals' },
  ]

  const OFFICER_LINKS = [
    { to: '/officer-dashboard', label: 'Dashboard' },
    { to: '/all-requests', label: 'All Requests' },
  ]

  const links = user?.role === 'officer' ? OFFICER_LINKS : CITIZEN_LINKS

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-title">Menu</div>
        <nav style={{ display: 'flex', flexDirection: 'column' }}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Account</div>
        <div style={{ padding: '1rem', background: 'var(--primary-ultra-light)', borderRadius: '0.875rem', border: '1px solid var(--primary-light)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Role</p>
          <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--dark)', margin: 0 }}>{user?.name}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)', margin: '0.5rem 0 0' }}>{user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}</p>
        </div>
      </div>

      <div className="sidebar-section">
        <div style={{ padding: '1rem', background: 'linear-gradient(135deg, var(--accent) 0%, #ff9800 100%)', borderRadius: '0.875rem', color: '#fff' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.3px', opacity: 0.9 }}>Support</p>
          <p style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.25rem' }}>Helpline</p>
          <p style={{ fontSize: '0.75rem', margin: 0, opacity: 0.95 }}>1800-11-0001</p>
          <p style={{ fontSize: '0.7rem', margin: '0.5rem 0 0', opacity: 0.8 }}>Mon–Fri, 9 AM – 6 PM</p>
        </div>
      </div>
    </aside>
  )
}
