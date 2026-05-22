// Home Page - Modern landing page with hero section
import { Link } from "react-router-dom";
const Home = ({ user }) => {
    return (
        <div>
            <section className="hero">
                <div className="hero-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1 1 60%' }}>
                            <h1>RTI Request Tracking System</h1>
                            <p>A simple, secure portal to file RTI applications and monitor responses online.</p>
                            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                                <Link to="/create-request" className="btn btn-primary btn-lg">File New RTI</Link>
                                <Link to="/track-request" className="btn btn-outline btn-lg">Track Your Request</Link>
                            </div>
                        </div>
                        <div style={{ flex: '1 1 35%', textAlign: 'right' }}>
                            <div style={{ display: 'inline-block', textAlign: 'left' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--gray-600)', fontWeight: 700 }}>Transparent Governance</div>
                                <div style={{ marginTop: '0.5rem', color: 'var(--gray-600)' }}>File requests, receive responses, and submit appeals — all in one place.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="page-container">
                <div className="stats-grid" style={{ marginTop: '1.5rem' }}>
                    <div className="stat-card">
                        <div className="stat-number">12,458</div>
                        <div className="stat-label">Total RTI Requests</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">8,756</div>
                        <div className="stat-label">Resolved Requests</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">2,231</div>
                        <div className="stat-label">Pending Requests</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">98%</div>
                        <div className="stat-label">Average Compliance</div>
                    </div>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <div className="glass-card">
                        <div className="section-heading">
                            <div>
                                <h2>How the RTI Process Works</h2>
                                <p>Submit your request and track its progress until closure.</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                            <div style={{ flex: '1 1 220px' }}>
                                <h4>1. File Application</h4>
                                <p style={{ color: 'var(--gray-600)' }}>Provide details and submit your RTI request online.</p>
                            </div>
                            <div style={{ flex: '1 1 220px' }}>
                                <h4>2. Department Review</h4>
                                <p style={{ color: 'var(--gray-600)' }}>Application is routed to the relevant department for review.</p>
                            </div>
                            <div style={{ flex: '1 1 220px' }}>
                                <h4>3. Response</h4>
                                <p style={{ color: 'var(--gray-600)' }}>Officer provides a response within statutory timelines.</p>
                            </div>
                            <div style={{ flex: '1 1 220px' }}>
                                <h4>4. Download</h4>
                                <p style={{ color: 'var(--gray-600)' }}>Download the response and close the request.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
