// Create RTI Request Page - Modern form design
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRTIRequest } from "../services/api";

const CreateRequest = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: "", description: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await createRTIRequest(formData);
            setSuccess("Request submitted successfully!");
            setTimeout(() => navigate("/my-requests"), 1500);
        } catch (err) {
            setError(
                err.response?.data?.error || "Failed to create request. Try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header fade-in">
                <h1>Submit New RTI Request</h1>
                <p>Provide clear and detailed information about what you're requesting</p>
            </div>

            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                {/* Info Card */}
                <div className="card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, var(--primary-ultra-light), #f0f3ff)', borderColor: 'var(--primary-light)' }}>
                    <h3 style={{ color: 'var(--primary)', margin: '0 0 0.75rem 0', fontSize: '1rem' }}>📋 How to Write Your Request</h3>
                    <ul style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--gray-700)', fontSize: '0.95rem' }}>
                        <li style={{ marginBottom: '0.5rem' }}>Be specific about the information you need</li>
                        <li style={{ marginBottom: '0.5rem' }}>Include relevant dates, departments, or keywords</li>
                        <li>Avoid vague or overly broad requests</li>
                    </ul>
                </div>

                {/* Form Card */}
                <div className="card">
                    {error && <div className="alert alert-error" style={{ marginBottom: '1.5rem' }}>{error}</div>}
                    {success && <div className="alert alert-success" style={{ marginBottom: '1.5rem' }}>{success}</div>}

                    <form onSubmit={handleSubmit}>
                        {/* Title Field */}
                        <div className="form-group">
                            <label htmlFor="title" style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Request Title *</label>
                            <input
                                id="title"
                                type="text"
                                name="title"
                                placeholder="E.g., Budget allocation for Education Department 2024"
                                value={formData.title}
                                onChange={handleChange}
                                maxLength="200"
                                required
                            />
                            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', margin: '0.5rem 0 0' }}>
                                {formData.title.length}/200 characters
                            </p>
                        </div>

                        {/* Description Field */}
                        <div className="form-group">
                            <label htmlFor="description" style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Request Description *</label>
                            <textarea
                                id="description"
                                name="description"
                                placeholder="Describe in detail what information you are requesting and why you need it. Include specific dates, departments, or any other relevant details..."
                                value={formData.description}
                                onChange={handleChange}
                                maxLength="2000"
                                required
                            />
                            <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', margin: '0.5rem 0 0' }}>
                                {formData.description.length}/2000 characters
                            </p>
                        </div>

                        {/* Form Actions */}
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading || !formData.title || !formData.description}
                                style={{ flex: 1 }}
                            >
                                {loading ? '⏳ Submitting...' : '✓ Submit Request'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => navigate("/my-requests")}
                                disabled={loading}
                                style={{ flex: 1 }}
                            >
                                Cancel
                            </button>
                        </div>

                        {/* Form Footer */}
                        <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '1.5rem', textAlign: 'center' }}>
                            After submission, your request will be reviewed and assigned to the relevant authority. You'll receive updates at each stage.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateRequest;
