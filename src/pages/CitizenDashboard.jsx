// Citizen Dashboard Page - Modern dashboard with stats and quick actions
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyRequests } from "../services/api";

const CitizenDashboard = ({ user }) => {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        underReview: 0,
        resolved: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await getMyRequests();
                const requests = res.data.requests;
                setStats({
                    total: requests.length,
                    pending: requests.filter((r) => r.status === "Pending").length,
                    underReview: requests.filter((r) => r.status === "Under Review")
                        .length,
                    resolved: requests.filter((r) => r.status === "Resolved").length,
                });
            } catch (err) {
                console.error("Error fetching stats:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="loading" style={{ height: 'calc(100vh - 80px)' }}>Loading your dashboard...</div>;
    }

    return (
        <div className="page-container">
            <div className="page-header fade-in">
                <h1>Welcome, {user?.name || "Citizen"}</h1>
                <p>Track and manage your RTI requests with real-time status updates</p>
            </div>

            {/* Stats Grid */}
            <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
                <div className="stat-card">
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📋</div>
                    <div className="stat-number">{stats.total}</div>
                    <div className="stat-label">Total Requests</div>
                </div>
                <div className="stat-card">
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⏳</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning)', margin: '0.75rem 0' }}>
                        {stats.pending}
                    </div>
                    <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card">
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🔍</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', margin: '0.75rem 0' }}>
                        {stats.underReview}
                    </div>
                    <div className="stat-label">Under Review</div>
                </div>
                <div className="stat-card">
                    <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✅</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)', margin: '0.75rem 0' }}>
                        {stats.resolved}
                    </div>
                    <div className="stat-label">Resolved</div>
                </div>
            </div>

            {/* Progress Tracker */}
            <div className="card" style={{ marginBottom: '2.5rem' }}>
                <div className="section-heading">
                    <h2>RTI Request Journey</h2>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '1.5rem',
                    paddingTop: '1rem'
                }}>
                    {[
                        { step: 1, title: 'Submitted', desc: 'Request received' },
                        { step: 2, title: 'Pending', desc: 'Awaiting review' },
                        { step: 3, title: 'Under Review', desc: 'Being processed' },
                        { step: 4, title: 'Resolved', desc: 'Response ready' }
                    ].map((item) => (
                        <div key={item.step} style={{
                            padding: '1.5rem',
                            background: 'linear-gradient(135deg, var(--primary-ultra-light), #f0f3ff)',
                            borderRadius: '1rem',
                            textAlign: 'center',
                            border: '2px solid var(--primary-light)',
                            transition: 'var(--transition)'
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: `linear-gradient(135deg, var(--primary), #0a3580)`,
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.25rem',
                                fontWeight: 800,
                                margin: '0 auto 0.75rem',
                                boxShadow: '0 4px 15px rgba(13, 71, 161, 0.2)'
                            }}>
                                {item.step}
                            </div>
                            <h4 style={{ margin: '0.75rem 0 0.35rem', color: 'var(--dark)' }}>{item.title}</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', margin: 0 }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card" style={{ marginBottom: '2.5rem' }}>
                <div className="section-heading">
                    <h2>Quick Actions</h2>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.25rem',
                    paddingTop: '0.5rem'
                }}>
                    <Link to="/create-request" className="btn btn-primary" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                        Submit New Request
                    </Link>
                    <Link to="/my-requests" className="btn btn-outline" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                        View All Requests
                    </Link>
                    <Link to="/track-request" className="btn btn-outline" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                        Track Status
                    </Link>
                    <Link to="/appeals" className="btn btn-outline" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                        File Appeal
                    </Link>
                </div>
            </div>

            {/* Info Section */}
            <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>About RTI</h3>
                    <p>The Right to Information Act, 2005 provides you with the right to seek information from public authorities, promoting transparency and accountability in government.</p>
                    <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--gray-600)' }}>Track your requests in real-time and receive updates at each stage of the process.</p>
                </div>
                <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.08), rgba(255, 127, 0, 0.03))', borderColor: 'rgba(255, 127, 0, 0.2)' }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Need Help?</h3>
                    <p><strong>Helpline Support</strong></p>
                    <p style={{ color: 'var(--accent)', fontWeight: 700, marginBottom: '0.5rem' }}>1800-11-0001</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Monday – Friday, 9 AM – 6 PM IST</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '1rem' }}>Email: support@rti.gov.in</p>
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
