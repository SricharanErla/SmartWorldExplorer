import { useState } from "react";
import tripService from "../services/tripService";

function SavedTrips() {
  const [userId, setUserId] = useState("");
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadTrips() {
    if (!userId) {
      setError("Enter a user ID to load trips.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await tripService.getByUser(Number(userId));
      setTrips(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load trips.");
    } finally {
      setLoading(false);
    }
  }

  async function deleteTrip(tripId) {
    try {
      await tripService.remove(tripId);
      setTrips((prev) => prev.filter((trip) => trip.id !== tripId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete trip.");
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Saved Trips</h1>
        <div className="flex items-center gap-2">
          <input
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <button
            className="rounded-xl bg-brand-teal px-4 py-2 text-sm font-semibold text-white"
            onClick={loadTrips}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load Trips"}
          </button>
        </div>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="space-y-3">
        {trips.map((trip) => (
          <article key={trip.id} className="card-surface flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-bold">{trip.title}</h2>
              <p className="text-sm text-slate-600">{trip.dates}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">{trip.status}</span>
              <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">Open</button>
              <button
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700"
                onClick={() => deleteTrip(trip.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {!loading && !error && trips.length === 0 && (
        <p className="text-sm text-slate-500">No trips loaded yet.</p>
      )}
    </section>
  );
}

export default SavedTrips;
