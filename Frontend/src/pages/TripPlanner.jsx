import { useMemo, useState } from "react";
import travelService from "../services/travelService";

function TripPlanner() {
  const [form, setForm] = useState({
    destination: "",
    days: 3,
    budget: "",
    interests: "beach, food",
    origin: ""
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const userId = useMemo(() => {
    const raw = localStorage.getItem("userId");
    return raw ? Number(raw) : null;
  }, []);

  async function handleGeneratePlan(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const payload = {
        destination: form.destination,
        days: Number(form.days),
        budget: form.budget ? Number(form.budget) : null,
        interests: form.interests
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        origin: form.origin || null,
        userId
      };

      const planned = await travelService.plan(payload);
      setResult(planned);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate plan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Trip Planner</h1>
      <p className="text-sm text-slate-600">
        Plan your entire trip in one click: route, weather, hotels, restaurants, itinerary, and budget estimate.
      </p>

      <form onSubmit={handleGeneratePlan} className="card-surface grid gap-4 p-5 md:grid-cols-2">
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Destination (e.g. Goa)"
          value={form.destination}
          onChange={(e) => setForm((prev) => ({ ...prev, destination: e.target.value }))}
          required
        />
        <input
          type="number"
          min="1"
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Days"
          value={form.days}
          onChange={(e) => setForm((prev) => ({ ...prev, days: e.target.value }))}
          required
        />
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Budget"
          value={form.budget}
          onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
          required
        />
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Interests (comma separated)"
          value={form.interests}
          onChange={(e) => setForm((prev) => ({ ...prev, interests: e.target.value }))}
        />
        <input
          className="rounded-xl border border-slate-300 px-3 py-2"
          placeholder="Origin (optional)"
          value={form.origin}
          onChange={(e) => setForm((prev) => ({ ...prev, origin: e.target.value }))}
        />
        <button type="submit" className="md:col-span-2 rounded-xl bg-brand-ink px-4 py-2 font-semibold text-white">
          {loading ? "Generating..." : "Generate Plan"}
        </button>
      </form>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {result && (
        <div className="space-y-4">
          <div className="card-surface p-5">
            <h2 className="text-xl font-bold">Route & Weather</h2>
            <p className="mt-2 text-sm text-slate-700">
              Route: {result.route?.origin} → {result.route?.destination}
            </p>
            <p className="text-sm text-slate-700">
              Distance: {result.route?.distanceText} | Duration: {result.route?.durationText}
            </p>
            <p className="text-sm text-slate-700">
              Weather: {result.weather?.conditionMain} ({result.weather?.temperatureCelsius}°C)
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card-surface p-5">
              <h3 className="text-lg font-bold">Recommended Hotels</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-700">
                {result.hotels?.map((hotel) => (
                  <li key={hotel.id}>
                    {hotel.name} - {hotel.starRating || "N/A"}★ - ₹{hotel.pricePerNight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface p-5">
              <h3 className="text-lg font-bold">Recommended Restaurants</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-700">
                {result.restaurants?.map((restaurant) => (
                  <li key={restaurant.id}>
                    {restaurant.name} - {restaurant.cuisine || "Local"} - ₹{restaurant.averageCost}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card-surface p-5">
            <h3 className="text-lg font-bold">Daily Itinerary</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-700">
              {result.itinerary?.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="card-surface p-5">
            <h3 className="text-lg font-bold">Budget Breakdown</h3>
            <p className="mt-2 text-sm text-slate-700">Hotel: ₹{result.budgetBreakdown?.hotelCost}</p>
            <p className="text-sm text-slate-700">Food: ₹{result.budgetBreakdown?.foodCost}</p>
            <p className="text-sm text-slate-700">Transport: ₹{result.budgetBreakdown?.transportCost}</p>
            <p className="text-sm text-slate-700">Activities: ₹{result.budgetBreakdown?.activitiesCost}</p>
            <p className="mt-2 font-semibold text-slate-900">
              Total: ₹{result.budgetBreakdown?.totalEstimatedCost}
            </p>
            <p className="text-sm text-slate-700">Budget Delta: ₹{result.budgetBreakdown?.surplusOrDeficit}</p>
            {result.savedTripId && (
              <p className="mt-2 text-sm text-emerald-700">Trip saved successfully (ID: {result.savedTripId})</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default TripPlanner;
