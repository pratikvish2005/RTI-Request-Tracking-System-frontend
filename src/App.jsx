import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'

// Modern pages
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import CitizenDashboard from './pages/CitizenDashboard.jsx'
import CreateRequest from './pages/CreateRequest.jsx'
import MyRequests from './pages/MyRequests.jsx'
import OfficerDashboard from './pages/OfficerDashboard.jsx'
import AllRequests from './pages/AllRequests.jsx'
import TrackRequest from './pages/TrackRequest.jsx'
import Notifications from './pages/Notifications.jsx'
import Appeals from './pages/Appeals.jsx'

function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse user from localStorage:', err)
      }
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #f8faff 0%, #f0f3ff 100%)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 700 }}>Loading...</div>
        </div>
      </div>
    )
  }

  const PROTECTED_PATHS = ['/dashboard', '/create-request', '/my-requests', '/track-request', '/notifications', '/appeals', '/officer-dashboard', '/all-requests']
  const showSidebar = user && PROTECTED_PATHS.some(path => window.location.pathname.startsWith(path))

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'linear-gradient(135deg, #f8faff 0%, #f0f3ff 100%)' }}>
      <Navbar user={user} setUser={setUser} />
      <div style={{ display: 'flex', flex: 1 }}>
        {showSidebar && <Sidebar user={user} />}
        <main style={{ flex: 1, overflow: 'auto', minHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/dashboard" element={<ProtectedRoute user={user}><CitizenDashboard user={user} /></ProtectedRoute>} />
            <Route path="/create-request" element={<ProtectedRoute user={user}><CreateRequest user={user} /></ProtectedRoute>} />
            <Route path="/my-requests" element={<ProtectedRoute user={user}><MyRequests user={user} /></ProtectedRoute>} />
            <Route path="/track-request" element={<ProtectedRoute user={user}><TrackRequest user={user} /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute user={user}><Notifications user={user} /></ProtectedRoute>} />
            <Route path="/appeals" element={<ProtectedRoute user={user}><Appeals user={user} /></ProtectedRoute>} />

            <Route path="/officer-dashboard" element={<ProtectedRoute user={user}><OfficerDashboard user={user} /></ProtectedRoute>} />
            <Route path="/all-requests" element={<ProtectedRoute user={user}><AllRequests user={user} /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
