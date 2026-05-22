import { useState } from "react";

const Appeals = () => {
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({ requestId: "", reason: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("✅ Your appeal has been submitted. The officer will review it shortly.");
    setFormData({ requestId: "", reason: "" });
  };

  return (
    <div className="page-container">
      <div className="section-heading">
        <div>
          <h1>Appeals</h1>
          <p>Submit an appeal for any RTI decision with a concise, professional request.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
        <div className="glass-card">
          <h2>File an Appeal</h2>
          <p className="text-gray-600 mt-2">
            Provide your RTI request ID and a clear explanation for the appeal.
          </p>

          {success && <div className="alert alert-success mt-6">{success}</div>}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="form-group">
              <label htmlFor="requestId">Request ID</label>
              <input
                id="requestId"
                name="requestId"
                type="text"
                placeholder="Enter RTI request ID"
                value={formData.requestId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reason">Appeal Reason</label>
              <textarea
                id="reason"
                name="reason"
                placeholder="Describe why you are appealing the decision..."
                rows="6"
                value={formData.reason}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary form-btn">
              Submit Appeal
            </button>
          </form>
        </div>

        <div className="glass-card flex flex-col justify-between">
          <div>
            <h2>Appeal Guidelines</h2>
            <ul className="mt-4 space-y-3 text-gray-600 list-disc list-inside">
              <li>Keep your appeal concise and factual.</li>
              <li>Mention the original RTI request ID.</li>
              <li>Describe what information was denied or delayed.</li>
              <li>We will notify you once the appeal is reviewed.</li>
            </ul>
          </div>
          <div className="mt-6 rounded-3xl bg-brand-50 p-5">
            <p className="text-sm text-brand-700 font-semibold">Tip:</p>
            <p className="mt-2 text-gray-700">
              Include relevant dates or correspondence details to speed up review.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appeals;
