// All Requests Page - Officer view to manage all RTI requests with modern UI
import { useState, useEffect } from "react";
import { getAllRequests, updateRTIStatus } from "../services/api";

// Helper to get badge class based on status
const getBadgeClass = (status) => {
    switch (status) {
        case "Pending":
            return "badge badge-pending";
        case "Under Review":
            return "badge badge-under-review";
        case "Resolved":
            return "badge badge-resolved";
        default:
            return "badge";
    }
};

const AllRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const fetchRequests = async () => {
        try {
            const res = await getAllRequests();
            setRequests(res.data.requests);
        } catch (err) {
            setError("Failed to fetch requests.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    // Handle status update
    const handleStatusChange = async (id, newStatus) => {
        try {
            setError("");
            setSuccessMsg("");
            await updateRTIStatus(id, newStatus);
            setSuccessMsg("✅ Status updated successfully!");

            // Update the local state to reflect the change
            setRequests((prev) =>
                prev.map((req) =>
                    req.id === id ? { ...req, status: newStatus } : req
                )
            );

            // Clear success message after 3 seconds
            setTimeout(() => setSuccessMsg(""), 3000);
        } catch (err) {
            setError("Failed to update status.");
            console.error(err);
        }
    };

    if (loading) {
        return <div className="loading">⏳ Loading all requests...</div>;
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>📋 All RTI Requests</h1>
                <p>Review, manage and update the status of all submitted requests</p>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {successMsg && <div className="alert alert-success">{successMsg}</div>}

            {requests.length === 0 ? (
                <div className="empty-state">
                    <h3>📭 No requests found</h3>
                    <p>There are no RTI requests submitted yet.</p>
                </div>
            ) : (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Submitted By</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th>Update Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((req) => (
                                <tr key={req.id}>
                                    <td>
                                        <strong>{req.title}</strong>
                                        <br />
                                        <span style={{ fontSize: "0.8rem", color: "var(--gray-600)" }}>
                                            {req.description.length > 60
                                                ? req.description.substring(0, 60) + "..."
                                                : req.description}
                                        </span>
                                    </td>
                                    <td>
                                        {req.users?.name || "Unknown"}
                                        <br />
                                        <span style={{ fontSize: "0.8rem", color: "var(--gray-600)" }}>
                                            {req.users?.email || ""}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={getBadgeClass(req.status)}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td>
                                        {new Date(req.created_at).toLocaleDateString("en-IN")}
                                    </td>
                                    <td>
                                        <select
                                            className="status-select"
                                            value={req.status}
                                            onChange={(e) =>
                                                handleStatusChange(req.id, e.target.value)
                                            }
                                        >
                                            <option value="Pending">⏳ Pending</option>
                                            <option value="Under Review">🔍 Under Review</option>
                                            <option value="Resolved">✅ Resolved</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AllRequests;
