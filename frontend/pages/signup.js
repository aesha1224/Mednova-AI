import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import Navbar from "../components/Navbar";
import { login, register, saveAuthSession } from "../services/api";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      const auth = await login({
        email: form.email.trim(),
        password: form.password
      });
      saveAuthSession(auth.data);

      setSuccess("Account created and signed in successfully.");
      setForm({ name: "", email: "", password: "", confirmPassword: "" });
      setTimeout(() => {
        router.push("/");
      }, 600);
    } catch (err) {
      setError(err?.response?.data?.detail || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-textMain">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12">
        <section className="rounded-2xl border border-primary/20 bg-card p-8 shadow-lg">
          <h1 className="text-center font-display text-3xl font-bold text-textMain md:text-4xl">Create Your Account</h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-xl text-textSecondary">
            Sign up to keep your appointments, chat support history, and personalized health recommendations in one place.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-2xl space-y-5">
            <div>
              <label className="mb-2 block text-lg font-semibold text-textMain">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                placeholder="e.g. Jane Doe"
                className="w-full rounded-xl border border-primary/30 bg-background px-4 py-3 text-lg text-textMain outline-none transition placeholder:text-textSecondary placeholder:blur-[0.5px] focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-2 block text-lg font-semibold text-textMain">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(event) => handleChange("email", event.target.value)}
                placeholder="e.g. jane@example.com"
                className="w-full rounded-xl border border-primary/30 bg-background px-4 py-3 text-lg text-textMain outline-none transition placeholder:text-textSecondary placeholder:blur-[0.5px] focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-2 block text-lg font-semibold text-textMain">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(event) => handleChange("password", event.target.value)}
                placeholder="Enter a secure password"
                className="w-full rounded-xl border border-primary/30 bg-background px-4 py-3 text-lg text-textMain outline-none transition placeholder:text-textSecondary placeholder:blur-[0.5px] focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-2 block text-lg font-semibold text-textMain">Confirm Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.confirmPassword}
                onChange={(event) => handleChange("confirmPassword", event.target.value)}
                placeholder="Re-enter your password"
                className="w-full rounded-xl border border-primary/30 bg-background px-4 py-3 text-lg text-textMain outline-none transition placeholder:text-textSecondary placeholder:blur-[0.5px] focus:border-accent"
              />
            </div>

            {error ? <p className="text-base font-semibold text-red-500">{error}</p> : null}
            {success ? <p className="text-base font-semibold text-emerald-400">{success}</p> : null}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-gradient-to-r from-primary to-accent px-8 py-2.5 text-xl font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
              <Link
                href="/appointment"
                className="rounded-full border border-accent px-8 py-2.5 text-xl font-semibold text-accent transition-all duration-300 hover:bg-accent/10"
              >
                Go to Appointment
              </Link>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
