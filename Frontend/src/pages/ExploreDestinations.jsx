import { useEffect, useState } from "react";
import destinationService from "../services/destinationService";

function ExploreDestinations() {
  const [search, setSearch] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadAllDestinations();
  }, []);

  async function loadAllDestinations() {
    setLoading(true);
    setError("");
    try {
      const data = await destinationService.getAll();
      setDestinations(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load destinations.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!search.trim()) {
      await loadAllDestinations();
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await destinationService.searchByName(search.trim());
      setDestinations(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Explore Destinations</h1>

      <div className="card-surface grid gap-3 p-5 md:grid-cols-3">
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Search destination name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          className="rounded-xl bg-brand-teal px-4 py-2 font-semibold text-white"
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search Destinations"}
        </button>
        <button
          type="button"
          className="rounded-xl border border-slate-300 px-4 py-2 font-semibold text-slate-700"
          onClick={loadAllDestinations}
          disabled={loading}
        >
          Reset
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => (
          <article key={destination.id} className="card-surface p-5">
            <h2 className="text-xl font-bold">{destination.name}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {destination.city}, {destination.country}
            </p>
            <p className="mt-3 rounded-lg bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-700">
              Lat: {destination.latitude ?? "-"}, Lng: {destination.longitude ?? "-"}
            </p>
            <button className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium">
              View Details
            </button>
          </article>
        ))}
      </div>

      {!loading && !error && destinations.length === 0 && (
        <p className="text-sm text-slate-500">No destinations found.</p>
      )}
    </section>
  );
}

export default ExploreDestinations;
