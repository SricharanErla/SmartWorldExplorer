import { useEffect, useState } from "react";
import destinationService from "../services/destinationService";
import hotelService from "../services/hotelService";

function Hotels() {
  const [destinations, setDestinations] = useState([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState("");
  const [hotels, setHotels] = useState([]);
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

  async function searchHotels() {
    if (!selectedDestinationId) {
      setError("Please select a destination first.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await hotelService.getByDestination(selectedDestinationId);
      setHotels(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch hotels.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Hotels</h1>

      <div className="card-surface grid gap-3 p-5 md:grid-cols-4">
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
        <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Check-in" type="date" />
        <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Check-out" type="date" />
        <button
          type="button"
          className="rounded-xl bg-brand-teal px-4 py-2 font-semibold text-white"
          onClick={searchHotels}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search Hotels"}
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        {hotels.map((hotel) => (
          <article key={hotel.id} className="card-surface p-5">
            <h2 className="text-xl font-bold">{hotel.name}</h2>
            <p className="mt-2 text-sm text-slate-600">Rating: {hotel.starRating ?? "N/A"}</p>
            <p className="text-sm text-slate-600">Price: ${hotel.pricePerNight ?? "N/A"}/night</p>
            <button className="mt-4 rounded-lg bg-brand-ink px-3 py-1.5 text-sm font-semibold text-white">Book</button>
          </article>
        ))}
      </div>

      {!loading && !error && hotels.length === 0 && (
        <p className="text-sm text-slate-500">Search by destination to view hotels.</p>
      )}
    </section>
  );
}

export default Hotels;
