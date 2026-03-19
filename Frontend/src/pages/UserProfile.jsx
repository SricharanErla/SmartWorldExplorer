import { useState } from "react";
import reviewService from "../services/reviewService";

function UserProfile() {
  const [userId, setUserId] = useState("");
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  async function loadReviews() {
    if (!userId) {
      setError("Enter a user ID to fetch reviews.");
      return;
    }

    setError("");
    try {
      const data = await reviewService.getByUser(Number(userId));
      setReviews(data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load reviews.");
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">User Profile</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="card-surface md:col-span-1 p-5">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-ink text-2xl font-bold text-white">U</div>
          <h2 className="text-center text-xl font-bold">Traveler Name</h2>
          <p className="text-center text-sm text-slate-600">traveler@example.com</p>
        </article>

        <form className="card-surface md:col-span-2 grid gap-3 p-5">
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Full Name" />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Email" />
          <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Preferred Travel Style" />
          <button type="button" className="rounded-xl bg-brand-coral px-4 py-2 font-semibold text-white">Save Changes</button>
        </form>
      </div>

      <div className="card-surface space-y-3 p-5">
        <h2 className="text-xl font-bold">Your Reviews</h2>
        <div className="flex flex-wrap items-center gap-2">
          <input
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <button type="button" onClick={loadReviews} className="rounded-xl bg-brand-ink px-4 py-2 text-sm font-semibold text-white">
            Load Reviews
          </button>
        </div>

        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {reviews.length > 0 ? (
          <ul className="space-y-2">
            {reviews.map((review) => (
              <li key={review.id} className="rounded-xl border border-slate-200 p-3">
                <p className="text-sm font-semibold">Rating: {review.rating}/5</p>
                <p className="text-sm text-slate-600">{review.comment || "No comment"}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">No reviews loaded.</p>
        )}
      </div>
    </section>
  );
}

export default UserProfile;
