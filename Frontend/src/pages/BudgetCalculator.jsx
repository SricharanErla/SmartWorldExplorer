import { useEffect, useMemo, useState } from "react";
import destinationService from "../services/destinationService";

const HOTEL_RATES = {
  budget: 70,
  standard: 120,
  premium: 220,
  luxury: 380
};

const EXPENSIVE_COUNTRIES = new Set([
  "switzerland",
  "norway",
  "iceland",
  "singapore",
  "japan",
  "united states",
  "usa",
  "uae"
]);

function BudgetCalculator() {
  const [destinations, setDestinations] = useState([]);
  const [loadingDestinations, setLoadingDestinations] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    destinationId: "",
    travelers: 1,
    days: 3,
    hotelCategory: "standard"
  });

  useEffect(() => {
    async function loadDestinations() {
      setLoadingDestinations(true);
      setError("");
      try {
        const data = await destinationService.getAll();
        setDestinations(data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load destinations.");
      } finally {
        setLoadingDestinations(false);
      }
    }

    loadDestinations();
  }, []);

  const selectedDestination = useMemo(
    () => destinations.find((destination) => String(destination.id) === String(form.destinationId)),
    [destinations, form.destinationId]
  );

  const estimate = useMemo(() => {
    const travelers = Math.max(1, Number(form.travelers) || 1);
    const days = Math.max(1, Number(form.days) || 1);
    const rooms = Math.ceil(travelers / 2);
    const hotelRate = HOTEL_RATES[form.hotelCategory] || HOTEL_RATES.standard;

    const destinationMultiplier = selectedDestination
      ? EXPENSIVE_COUNTRIES.has((selectedDestination.country || "").toLowerCase())
        ? 1.25
        : 1.0
      : 1.0;

    const hotelCost = rooms * hotelRate * days;
    const foodCost = travelers * 35 * days;
    const localTransportCost = travelers * 20 * days;
    const activitiesCost = travelers * 30 * days;
    const baseTravelCost = travelers * 250;

    const subtotal = hotelCost + foodCost + localTransportCost + activitiesCost + baseTravelCost;
    const total = subtotal * destinationMultiplier;

    return {
      destinationMultiplier,
      rooms,
      hotelCost,
      foodCost,
      localTransportCost,
      activitiesCost,
      baseTravelCost,
      total
    };
  }, [form.days, form.hotelCategory, form.travelers, selectedDestination]);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Travel Budget Calculator</h1>

      <div className="card-surface grid gap-4 p-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Destination</label>
          <select
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
            value={form.destinationId}
            onChange={(e) => setForm((prev) => ({ ...prev, destinationId: e.target.value }))}
            disabled={loadingDestinations}
          >
            <option value="">Select destination</option>
            {destinations.map((destination) => (
              <option key={destination.id} value={destination.id}>
                {destination.name} ({destination.city}, {destination.country})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Number of Travelers</label>
          <input
            type="number"
            min="1"
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
            value={form.travelers}
            onChange={(e) => setForm((prev) => ({ ...prev, travelers: e.target.value }))}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Number of Days</label>
          <input
            type="number"
            min="1"
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
            value={form.days}
            onChange={(e) => setForm((prev) => ({ ...prev, days: e.target.value }))}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Hotel Category</label>
          <select
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
            value={form.hotelCategory}
            onChange={(e) => setForm((prev) => ({ ...prev, hotelCategory: e.target.value }))}
          >
            <option value="budget">Budget</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="card-surface p-5">
        <h2 className="text-xl font-bold">Estimated Total Travel Cost</h2>
        <p className="mt-2 text-3xl font-extrabold text-brand-ink">${estimate.total.toFixed(2)}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Estimated Rooms</p>
            <p className="font-semibold">{estimate.rooms}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Hotel Cost</p>
            <p className="font-semibold">${estimate.hotelCost.toFixed(2)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Food Cost</p>
            <p className="font-semibold">${estimate.foodCost.toFixed(2)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Local Transport</p>
            <p className="font-semibold">${estimate.localTransportCost.toFixed(2)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Activities</p>
            <p className="font-semibold">${estimate.activitiesCost.toFixed(2)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-sm">
            <p className="text-slate-500">Base Travel Cost</p>
            <p className="font-semibold">${estimate.baseTravelCost.toFixed(2)}</p>
          </div>
        </div>

        {selectedDestination && estimate.destinationMultiplier > 1 && (
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Cost adjusted by {estimate.destinationMultiplier}x for {selectedDestination.country}.
          </p>
        )}
      </div>
    </section>
  );
}

export default BudgetCalculator;
