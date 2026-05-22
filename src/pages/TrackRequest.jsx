import { useState, useEffect } from "react";
import { getMyRequests } from "../services/api";

const statusSteps = ["Submitted", "Pending", "Under Review", "Resolved"];

const TrackRequest = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await getMyRequests();
        setRequests(res.data.requests);
      } catch (err) {
        setError("Unable to load tracking information.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">⏳ Loading tracking timeline...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="section-heading">
        <div>
          <h1>Track Your RTI Requests</h1>
          <p>Follow each request with a clear status timeline and next-step guidance.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        {requests.length === 0 ? (
          <div className="glass-card">
            <h2>No Requests Found</h2>
            <p className="text-gray-600 mt-2">
              You haven&apos;t filed any RTI requests yet. Submit a new request to begin tracking.
            </p>
          </div>
        ) : (
          requests.map((req) => {
            const currentIndex = statusSteps.indexOf(req.status);
            return (
              <div key={req.id} className="glass-card">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{req.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{req.description}</p>
                  </div>
                  <span className="badge badge-resolved">{req.status}</span>
                </div>

                <div className="mt-6 space-y-3">
                  {statusSteps.map((step, index) => (
                    <div key={step} className="flex items-start gap-3">
                      <div
                        className={`mt-1 h-3 w-3 rounded-full ${
                          index <= currentIndex ? "bg-brand-500" : "bg-gray-300"
                        }`}
                      />
                      <div>
                        <p className="font-semibold text-gray-800">{step}</p>
                        <p className="text-sm text-gray-500">
                          {index <= currentIndex
                            ? "Completed"
                            : "Waiting for next update"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TrackRequest;
