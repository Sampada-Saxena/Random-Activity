import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [type, setType] = useState("");

  async function fetchActivity() {
    setLoading(true);
    setError("");
    setActivity(null);

    try {
      let url = "https://boredapi.com/api/activity";

      if (type !== "") {
        url += `?type=${type}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error("API Failed");

      const data = await response.json();
      setActivity(data);
    } catch (err) {
      setError("Oops! Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Fetch on initial page load
  useEffect(() => {
    fetchActivity();
  }, []);

  return (
    <div className="container">
      <h2>Random Activity Explorer</h2>

      {/* Filter Dropdown */}
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All Types</option>
        <option value="education">Education</option>
        <option value="recreational">Recreational</option>
        <option value="social">Social</option>
        <option value="charity">Charity</option>
        <option value="cooking">Cooking</option>
        <option value="busywork">Busywork</option>
        <option value="relaxation">Relaxation</option>
      </select>

      <div className="card">
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && activity && (
          <>
            <p className="info"><strong>Activity:</strong> {activity.activity}</p>
            <p className="info"><strong>Type:</strong> {activity.type}</p>
            <p className="info"><strong>Participants:</strong> {activity.participants}</p>
          </>
        )}

        <button onClick={fetchActivity} disabled={loading}>
          {loading ? "Please wait…" : "Get Another Activity"}
        </button>
      </div>
    </div>
  );
}

export default App;
