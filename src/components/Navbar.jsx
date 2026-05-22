import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import logo from '../assets/rti-logo.svg'

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <header style={{ background: '#fff', borderBottom: '1px solid #e8ecf0', position: 'sticky', top: 0, zIndex: 100, boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1rem', height: 80, display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 0.75, textDecoration: 'none', flexShrink: 0 }}>
          <img src={logo} alt="RTI Logo" style={{ width: 32, height: 32 }} />
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gray-500)' }}>RTI Request</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--dark)' }}>Tracking System</div>
          </div>
        </Link>

        {/* Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 0.25, flex: 1, justifyContent: 'flex-start' }}>
          {!user ? (
            <>
              <Link to="/" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/') ? 700 : 500, color: isActive('/') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>Home</Link>
              <Link to="/how" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/how') ? 700 : 500, color: isActive('/how') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>How It Works</Link>
            </>
          ) : user.role === 'citizen' ? (
            <>
              <Link to="/dashboard" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/dashboard') ? 700 : 500, color: isActive('/dashboard') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>Dashboard</Link>
              <Link to="/create-request" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/create-request') ? 700 : 500, color: isActive('/create-request') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>New Request</Link>
              <Link to="/my-requests" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/my-requests') ? 700 : 500, color: isActive('/my-requests') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>My Requests</Link>
            </>
          ) : (
            <>
              <Link to="/officer-dashboard" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/officer-dashboard') ? 700 : 500, color: isActive('/officer-dashboard') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>Dashboard</Link>
              <Link to="/all-requests" style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', fontWeight: isActive('/all-requests') ? 700 : 500, color: isActive('/all-requests') ? 'var(--primary)' : 'var(--gray-600)', textDecoration: 'none', borderRadius: 0.5, transition: 'all 0.25s' }}>Requests</Link>
            </>
          )}
        </nav>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          {!user ? (
            <>
              <Link to="/login" style={{ padding: '0.65rem 1rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--dark)', border: '2px solid var(--gray-200)', background: '#fff', borderRadius: '0.75rem', textDecoration: 'none', transition: 'all 0.25s' }}>Login</Link>
              <Link to="/register" style={{ padding: '0.65rem 1rem', fontSize: '0.95rem', fontWeight: 600, color: '#fff', background: 'linear-gradient(135deg, var(--primary), #0b3b86)', border: 'none', borderRadius: '0.75rem', textDecoration: 'none', transition: 'all 0.25s' }}>Register</Link>
            </>
          ) : (
            <>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', padding: '0.4rem 1rem', borderRadius: '999px', background: 'var(--primary-light)', color: 'var(--primary)', letterSpacing: '0.5px' }}>{user.role}</span>
              <button onClick={handleLogout} style={{ padding: '0.65rem 1rem', fontSize: '0.95rem', fontWeight: 600, color: '#fff', background: 'var(--danger)', border: 'none', borderRadius: '0.75rem', cursor: 'pointer', transition: 'all 0.25s' }}>Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
