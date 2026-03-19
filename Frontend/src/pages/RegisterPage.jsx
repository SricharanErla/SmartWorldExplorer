import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    fullName: ""
  });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await authService.register(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  }

  return (
    <section className="mx-auto max-w-lg">
      <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6">
        <h1 className="text-2xl font-bold">Create Account</h1>
        {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
        <input
          placeholder="Full Name"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-brand-teal"
          value={form.fullName}
          onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
          required
        />
        <input
          placeholder="Username"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-brand-teal"
          value={form.username}
          onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-brand-teal"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-brand-teal"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          required
        />
        <button className="w-full rounded-xl bg-brand-coral px-4 py-2 font-semibold text-white">Register</button>
      </form>
    </section>
  );
}

export default RegisterPage;
