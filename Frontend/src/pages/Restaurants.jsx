import { useEffect, useState } from "react";
import destinationService from "../services/destinationService";
import restaurantService from "../services/restaurantService";

function Restaurants() {
  const [destinations, setDestinations] = useState([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDestinations() {
      try {
        const data = await destinationService.getAll();
        setDestinations(data || []);
      } catch {
        setError("Failed to load destinations.");
      }
    }
    loadDestinations();
  }, []);

  async function searchRestaurants() {
    if (!selectedDestinationId) {
      setError("Please select a destination first.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await restaurantService.getByDestination(selectedDestinationId);
      setRestaurants(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch restaurants.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Restaurants</h1>

      <div className="card-surface grid gap-3 p-5 md:grid-cols-3">
        <select
          className="rounded-xl border border-slate-300 px-3 py-2"
          value={selectedDestinationId}
          onChange={(e) => setSelectedDestinationId(e.target.value)}
        >
          <option value="">Select destination</option>
          {destinations.map((destination) => (
            <option key={destination.id} value={destination.id}>
              {destination.name} ({destination.city})
            </option>
          ))}
        </select>
        <button
          type="button"
          className="rounded-xl bg-brand-coral px-4 py-2 font-semibold text-white"
          onClick={searchRestaurants}
          disabled={loading}
        >
          {loading ? "Searching..." : "Find Restaurants"}
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <article key={restaurant.id} className="card-surface p-5">
            <h2 className="text-xl font-bold">{restaurant.name}</h2>
            <p className="mt-2 text-sm text-slate-600">Cuisine: {restaurant.cuisine}</p>
            <p className="text-sm text-slate-600">Budget: ${restaurant.averageCost ?? "N/A"}</p>
            <button className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium">Reserve</button>
          </article>
        ))}
      </div>

      {!loading && !error && restaurants.length === 0 && (
        <p className="text-sm text-slate-500">Search by destination to view restaurants.</p>
      )}
    </section>
  );
}

export default Restaurants;
