import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await authService.login(form);
      localStorage.setItem("token", data.token);
      if (data.userId) {
        localStorage.setItem("userId", String(data.userId));
      }
      if (data.username) {
        localStorage.setItem("username", data.username);
      }
      if (data.role) {
        localStorage.setItem("role", data.role);
      }
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid login credentials.");
    }
  }

  return (
    <section className="mx-auto max-w-lg">
      <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6">
        <h1 className="text-2xl font-bold">Login</h1>
        {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
        <input
          placeholder="Username"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-brand-teal"
          value={form.username}
          onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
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
        <button className="w-full rounded-xl bg-brand-ink px-4 py-2 font-semibold text-white">Sign In</button>
      </form>
    </section>
  );
}

export default LoginPage;
