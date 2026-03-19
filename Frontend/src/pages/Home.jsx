import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="space-y-8">
      <div className="card-surface p-8 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-teal">Travel Planner Suite</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">Plan your entire journey from discovery to booking.</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Build routes, compare weather, browse hotels and restaurants, and manage your saved trips.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/explore-destinations" className="rounded-xl bg-brand-ink px-4 py-2 text-sm font-semibold text-white">Explore Destinations</Link>
          <Link to="/trip-planner" className="rounded-xl bg-brand-coral px-4 py-2 text-sm font-semibold text-white">Start Trip Planner</Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {["Destinations", "Routes", "Saved Trips"].map((item) => (
          <article key={item} className="card-surface p-5">
            <h2 className="text-xl font-bold">{item}</h2>
            <p className="mt-2 text-sm text-slate-600">Quick tools and recommendations for your next journey.</p>
            <button className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700">Open</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Home;
