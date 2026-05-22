// My Requests Page - Shows citizen's own RTI requests with modern UI
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyRequests } from "../services/api";
import { generateRTIPdf } from "../utils/pdfGenerator";

// Helper to get badge class based on status
const getBadgeClass = (status) => {
    switch (status) {
        case "Pending":
            return "badge badge-pending";
        case "Under Review":
            return "badge badge-reviewed";
        case "Resolved":
            return "badge badge-resolved";
        default:
            return "badge";
    }
};

const MyRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const res = await getMyRequests();
                setRequests(res.data.requests);
            } catch (err) {
                setError("Failed to fetch requests.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    if (loading) {
        return <div className="loading" style={{ height: 'calc(100vh - 80px)' }}>Loading your requests...</div>;
    }

    return (
        <div className="page-container">
            <div className="page-header fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                        <h1>My RTI Requests</h1>
                        <p>Track and manage all your submitted requests</p>
                    </div>
                    <Link to="/create-request" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                        New Request
                    </Link>
                </div>
            </div>

            {error && <div className="alert alert-error" style={{ marginBottom: '2rem' }}>{error}</div>}

            {requests.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                    <h3 style={{ color: 'var(--dark)', marginBottom: '0.5rem' }}>No requests yet</h3>
                    <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>You haven't submitted any RTI requests yet. Start by creating one to track government information requests.</p>
                    <Link to="/create-request" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                        Submit Your First Request
                    </Link>
                </div>
            ) : (
                <div>
                    {/* Stats Summary */}
                    <div className="grid-4" style={{ marginBottom: '2rem' }}>
                        <div className="stat-card">
                            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>📋</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
                                {requests.length}
                            </div>
                            <div className="stat-label">Total</div>
                        </div>
                        <div className="stat-card">
                            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>⏳</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning)' }}>
                                {requests.filter(r => r.status === 'Pending').length}
                            </div>
                            <div className="stat-label">Pending</div>
                        </div>
                        <div className="stat-card">
                            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>🔍</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
                                {requests.filter(r => r.status === 'Under Review').length}
                            </div>
                            <div className="stat-label">Under Review</div>
                        </div>
                        <div className="stat-card">
                            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>✅</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>
                                {requests.filter(r => r.status === 'Resolved').length}
                            </div>
                            <div className="stat-label">Resolved</div>
                        </div>
                    </div>

                    {/* Requests Table */}
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Date Submitted</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map((req) => (
                                    <tr key={req.id}>
                                        <td>
                                            <div style={{ fontWeight: 700, marginBottom: '0.35rem', color: 'var(--dark)' }}>
                                                {req.title}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: 1.4 }}>
                                                {req.description.length > 70
                                                    ? req.description.substring(0, 70) + "..."
                                                    : req.description}
                                            </div>
                                        </td>
                                        <td>
                                            <span className={getBadgeClass(req.status)}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td style={{ whiteSpace: 'nowrap' }}>
                                            {new Date(req.created_at).toLocaleDateString("en-IN")}
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-outline"
                                                onClick={() => generateRTIPdf(req)}
                                                title="Download Request as PDF"
                                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', textDecoration: 'none' }}
                                            >
                                                Download
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyRequests;
