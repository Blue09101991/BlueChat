import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await login(email, password);
      navigate("/app", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in with your email and password.">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-mist-300">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/[0.12] bg-black/25 px-4 py-3.5 text-[15px] text-white outline-none ring-0 transition duration-200 placeholder:text-mist-500 hover:border-white/20 focus:border-lagoon-400/55 focus:ring-2 focus:ring-lagoon-500/25"
            placeholder="you@example.com"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-mist-300">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-white/[0.12] bg-black/25 px-4 py-3.5 text-[15px] text-white outline-none transition duration-200 hover:border-white/20 focus:border-lagoon-400/55 focus:ring-2 focus:ring-lagoon-500/25"
          />
        </div>
        {error && (
          <p className="rounded-2xl border border-red-400/30 bg-red-500/[0.12] px-4 py-3 text-sm text-red-100">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-2xl bg-gradient-to-r from-wave-500 to-lagoon-500 py-4 font-display text-sm font-semibold text-ocean-950 shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)] transition duration-200 hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:opacity-50"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-10 border-t border-white/[0.08] pt-8 text-center text-sm text-mist-300">
        No account?{" "}
        <Link to="/register" className="font-semibold text-lagoon-400 hover:text-lagoon-300">
          Register
        </Link>
      </p>
    </AuthShell>
  );
}
