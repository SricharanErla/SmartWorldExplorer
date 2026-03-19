import { useEffect, useMemo, useState } from "react";
import destinationService from "../services/destinationService";
import hotelService from "../services/hotelService";
import restaurantService from "../services/restaurantService";
import reviewService from "../services/reviewService";

function AdminDashboard() {
  const [destinations, setDestinations] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [destinationForm, setDestinationForm] = useState({
    name: "",
    city: "",
    country: "",
    description: "",
    latitude: "",
    longitude: ""
  });

  const [hotelForm, setHotelForm] = useState({
    name: "",
    address: "",
    pricePerNight: "",
    starRating: ""
  });

  const [restaurantForm, setRestaurantForm] = useState({
    name: "",
    address: "",
    cuisine: "",
    averageCost: ""
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    if (selectedDestinationId) {
      loadDestinationResources(selectedDestinationId);
    } else {
      setHotels([]);
      setRestaurants([]);
    }
  }, [selectedDestinationId]);

  const stats = useMemo(
    () => [
      { label: "Destinations", value: destinations.length },
      { label: "Hotels", value: hotels.length },
      { label: "Restaurants", value: restaurants.length },
      { label: "Reviews", value: reviews.length }
    ],
    [destinations.length, hotels.length, restaurants.length, reviews.length]
  );

  async function loadDashboardData() {
    setError("");
    try {
      const [destinationData, reviewData] = await Promise.all([
        destinationService.getAll(),
        reviewService.getAll()
      ]);

      setDestinations(destinationData || []);
      setReviews(reviewData || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin data.");
    }
  }

  async function loadDestinationResources(destinationId) {
    setError("");
    try {
      const [hotelData, restaurantData] = await Promise.all([
        hotelService.getByDestination(destinationId),
        restaurantService.getByDestination(destinationId)
      ]);

      setHotels(hotelData || []);
      setRestaurants(restaurantData || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load hotels/restaurants.");
    }
  }

  async function handleAddDestination(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      await destinationService.create({
        ...destinationForm,
        latitude: destinationForm.latitude ? Number(destinationForm.latitude) : null,
        longitude: destinationForm.longitude ? Number(destinationForm.longitude) : null
      });

      setSuccess("Destination added successfully.");
      setDestinationForm({
        name: "",
        city: "",
        country: "",
        description: "",
        latitude: "",
        longitude: ""
      });
      await loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add destination.");
    }
  }

  async function handleAddHotel(event) {
    event.preventDefault();
    if (!selectedDestinationId) {
      setError("Select a destination before adding hotels.");
      return;
    }

    setError("");
    setSuccess("");
    try {
      await hotelService.create(selectedDestinationId, {
        ...hotelForm,
        pricePerNight: hotelForm.pricePerNight ? Number(hotelForm.pricePerNight) : null,
        starRating: hotelForm.starRating ? Number(hotelForm.starRating) : null
      });

      setSuccess("Hotel added successfully.");
      setHotelForm({ name: "", address: "", pricePerNight: "", starRating: "" });
      await loadDestinationResources(selectedDestinationId);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add hotel.");
    }
  }

  async function handleAddRestaurant(event) {
    event.preventDefault();
    if (!selectedDestinationId) {
      setError("Select a destination before adding restaurants.");
      return;
    }

    setError("");
    setSuccess("");
    try {
      await restaurantService.create(selectedDestinationId, {
        ...restaurantForm,
        averageCost: restaurantForm.averageCost ? Number(restaurantForm.averageCost) : null
      });

      setSuccess("Restaurant added successfully.");
      setRestaurantForm({ name: "", address: "", cuisine: "", averageCost: "" });
      await loadDestinationResources(selectedDestinationId);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add restaurant.");
    }
  }

  async function handleDeleteHotel(hotelId) {
    setError("");
    setSuccess("");
    try {
      await hotelService.remove(hotelId);
      setSuccess("Hotel deleted.");
      await loadDestinationResources(selectedDestinationId);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete hotel.");
    }
  }

  async function handleDeleteRestaurant(restaurantId) {
    setError("");
    setSuccess("");
    try {
      await restaurantService.remove(restaurantId);
      setSuccess("Restaurant deleted.");
      await loadDestinationResources(selectedDestinationId);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete restaurant.");
    }
  }

  async function handleDeleteReview(reviewId) {
    setError("");
    setSuccess("");
    try {
      await reviewService.remove(reviewId);
      setSuccess("Review deleted.");
      setReviews((prev) => prev.filter((review) => review.id !== reviewId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete review.");
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="card-surface p-5">
            <p className="text-xs uppercase text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-extrabold">{stat.value}</p>
          </article>
        ))}
      </div>

      {success && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{success}</p>}
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="card-surface space-y-4 p-5">
        <h2 className="text-xl font-bold">Add Destination</h2>
        <form onSubmit={handleAddDestination} className="grid gap-3 md:grid-cols-2">
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Name" value={destinationForm.name} onChange={(e) => setDestinationForm((prev) => ({ ...prev, name: e.target.value }))} required />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="City" value={destinationForm.city} onChange={(e) => setDestinationForm((prev) => ({ ...prev, city: e.target.value }))} />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Country" value={destinationForm.country} onChange={(e) => setDestinationForm((prev) => ({ ...prev, country: e.target.value }))} />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Latitude" value={destinationForm.latitude} onChange={(e) => setDestinationForm((prev) => ({ ...prev, latitude: e.target.value }))} />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Longitude" value={destinationForm.longitude} onChange={(e) => setDestinationForm((prev) => ({ ...prev, longitude: e.target.value }))} />
          <textarea className="md:col-span-2 rounded-xl border border-slate-300 px-3 py-2" rows="2" placeholder="Description" value={destinationForm.description} onChange={(e) => setDestinationForm((prev) => ({ ...prev, description: e.target.value }))} />
          <button className="md:col-span-2 rounded-xl bg-brand-teal px-4 py-2 font-semibold text-white">Add Destination</button>
        </form>
      </div>

      <div className="card-surface space-y-4 p-5">
        <h2 className="text-xl font-bold">Manage Hotels & Restaurants</h2>

        <select
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
          value={selectedDestinationId}
          onChange={(e) => setSelectedDestinationId(e.target.value)}
        >
          <option value="">Select destination</option>
          {destinations.map((destination) => (
            <option key={destination.id} value={destination.id}>
              {destination.name} ({destination.city}, {destination.country})
            </option>
          ))}
        </select>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Add Hotel</h3>
            <form onSubmit={handleAddHotel} className="grid gap-2">
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Name" value={hotelForm.name} onChange={(e) => setHotelForm((prev) => ({ ...prev, name: e.target.value }))} required />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Address" value={hotelForm.address} onChange={(e) => setHotelForm((prev) => ({ ...prev, address: e.target.value }))} />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Price Per Night" value={hotelForm.pricePerNight} onChange={(e) => setHotelForm((prev) => ({ ...prev, pricePerNight: e.target.value }))} />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Star Rating" value={hotelForm.starRating} onChange={(e) => setHotelForm((prev) => ({ ...prev, starRating: e.target.value }))} />
              <button className="rounded-xl bg-brand-ink px-4 py-2 text-sm font-semibold text-white">Add Hotel</button>
            </form>

            <div className="space-y-2">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <p className="font-semibold">{hotel.name}</p>
                    <p className="text-xs text-slate-500">${hotel.pricePerNight ?? "N/A"} • {hotel.starRating ?? "-"}★</p>
                  </div>
                  <button onClick={() => handleDeleteHotel(hotel.id)} className="rounded-lg bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">Delete</button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Add Restaurant</h3>
            <form onSubmit={handleAddRestaurant} className="grid gap-2">
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Name" value={restaurantForm.name} onChange={(e) => setRestaurantForm((prev) => ({ ...prev, name: e.target.value }))} required />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Address" value={restaurantForm.address} onChange={(e) => setRestaurantForm((prev) => ({ ...prev, address: e.target.value }))} />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Cuisine" value={restaurantForm.cuisine} onChange={(e) => setRestaurantForm((prev) => ({ ...prev, cuisine: e.target.value }))} />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Average Cost" value={restaurantForm.averageCost} onChange={(e) => setRestaurantForm((prev) => ({ ...prev, averageCost: e.target.value }))} />
              <button className="rounded-xl bg-brand-coral px-4 py-2 text-sm font-semibold text-white">Add Restaurant</button>
            </form>

            <div className="space-y-2">
              {restaurants.map((restaurant) => (
                <div key={restaurant.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <p className="font-semibold">{restaurant.name}</p>
                    <p className="text-xs text-slate-500">{restaurant.cuisine ?? "General"} • ${restaurant.averageCost ?? "N/A"}</p>
                  </div>
                  <button onClick={() => handleDeleteRestaurant(restaurant.id)} className="rounded-lg bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card-surface space-y-4 p-5">
        <h2 className="text-xl font-bold">Delete Reviews</h2>
        <div className="space-y-2">
          {reviews.map((review) => (
            <div key={review.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
              <div>
                <p className="font-semibold">Review #{review.id}</p>
                <p className="text-sm text-slate-600">Rating: {review.rating}/5</p>
                <p className="text-xs text-slate-500">{review.comment || "No comment"}</p>
              </div>
              <button
                onClick={() => handleDeleteReview(review.id)}
                className="rounded-lg bg-red-50 px-3 py-1 text-xs font-semibold text-red-700"
              >
                Delete
              </button>
            </div>
          ))}
          {reviews.length === 0 && <p className="text-sm text-slate-500">No reviews found.</p>}
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
