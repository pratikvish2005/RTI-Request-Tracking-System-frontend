import { useState, useEffect } from "react";
import { getMyRequests } from "../services/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await getMyRequests();
        const items = res.data.requests.map((req) => ({
          id: req.id,
          title: req.title,
          message: `Your request is now ${req.status.toLowerCase()}.`,
          timestamp: req.updated_at || req.created_at,
          status: req.status,
        }));
        setNotifications(items.reverse());
      } catch (err) {
        setError("Could not load notifications.");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">⏳ Loading notifications...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="section-heading">
        <div>
          <h1>Notifications</h1>
          <p>Receive real-time alerts about your RTI application progress.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="glass-card">
            <h2>No Notifications Yet</h2>
            <p className="text-gray-600 mt-2">You will see RTI updates here as your requests move forward.</p>
          </div>
        ) : (
          notifications.map((note) => (
            <div key={note.id} className="glass-card flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{note.title}</h2>
                  <p className="text-sm font-medium text-slate-500">{note.status}</p>
                </div>
                <span className="text-xs text-gray-500">{new Date(note.timestamp).toLocaleString('en-IN')}</span>
              </div>
              <p className="text-gray-600">{note.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
