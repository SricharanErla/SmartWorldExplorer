import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="card-surface mx-auto max-w-xl space-y-4 p-8 text-center">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="text-slate-600">The page you requested does not exist.</p>
      <Link
        to="/"
        className="inline-flex rounded-xl bg-brand-ink px-4 py-2 text-sm font-semibold text-white"
      >
        Back To Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
