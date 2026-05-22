// Officer Dashboard Page - Overview of all RTI requests
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllRequests } from "../services/api";

const OfficerDashboard = ({ user }) => {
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
                const res = await getAllRequests();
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
        return <div className="loading" style={{ height: 'calc(100vh - 80px)' }}>Loading officer dashboard...</div>;
    }

    return (
        <div className="page-container">
            <div className="page-header fade-in">
                <h1>Officer Dashboard</h1>
                <p>Manage RTI requests and maintain transparency with applicants</p>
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

            {/* Processing Timeline */}
            <div className="card" style={{ marginBottom: '2.5rem' }}>
                <div className="section-heading">
                    <h2>Processing Timeline</h2>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '1.5rem',
                    paddingTop: '1rem'
                }}>
                    {[
                        { step: 1, title: 'Submitted', desc: 'New requests in system' },
                        { step: 2, title: 'Pending', desc: 'Awaiting assignment' },
                        { step: 3, title: 'Under Review', desc: 'Processing documents' },
                        { step: 4, title: 'Resolved', desc: 'Response issued' }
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

            {/* Officer Responsibilities */}
            <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
                <div className="card">
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Your Responsibilities</h3>
                    <ul style={{ paddingLeft: '1.25rem', color: 'var(--gray-700)' }}>
                        <li style={{ marginBottom: '0.75rem' }}>Review RTI applications timely</li>
                        <li style={{ marginBottom: '0.75rem' }}>Collect required documents and information</li>
                        <li style={{ marginBottom: '0.75rem' }}>Provide accurate responses to applicants</li>
                        <li style={{ marginBottom: '0.75rem' }}>Maintain transparent communication</li>
                        <li>Ensure compliance with RTI Act guidelines</li>
                    </ul>
                </div>
                <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(7, 166, 107, 0.08), rgba(7, 166, 107, 0.03))', borderColor: 'rgba(7, 166, 107, 0.2)' }}>
                    <h3 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Compliance Reminder</h3>
                    <p style={{ marginBottom: '1rem' }}><strong>Response Timeline:</strong> 30 days from receipt (extendable to 60 days)</p>
                    <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--gray-600)' }}>Ensure all requests are processed within statutory timelines and applicants are kept informed at each stage.</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>For exemptions or extensions, file proper reasons with approval authority.</p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
                <div className="section-heading">
                    <h2>Quick Access</h2>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '1.25rem',
                    paddingTop: '0.5rem'
                }}>
                    <Link to="/all-requests" className="btn btn-primary" style={{ justifyContent: 'center', textDecoration: 'none' }}>
                        View All Requests
                    </Link>
                    <a href="/api/report" className="btn btn-outline" style={{ justifyContent: 'center', textDecoration: 'none', cursor: 'pointer' }}>
                        Generate Report
                    </a>
                </div>
            </div>
        </div>
    );
};

export default OfficerDashboard;
