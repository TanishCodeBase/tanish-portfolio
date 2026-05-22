// ─── Admin Login ───
// Single-admin email + password login. No signup.
// Dark premium styling matching the portfolio aesthetic.

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function AdminLogin() {
  const { user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Already logged in → go to admin
  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg-deep flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
      </div>
    );
  }
  if (user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      const messages = {
        "auth/invalid-credential": "Invalid email or password.",
        "auth/user-not-found": "No admin account found.",
        "auth/wrong-password": "Incorrect password.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
      };
      setError(messages[err.code] || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-deep tech-grid flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="font-display font-bold text-xl text-fg-primary tracking-tight">
              Admin
            </span>
          </div>
          <p className="text-fg-muted text-sm">
            Sign in to manage your portfolio
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5 shadow-glow-card">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-line text-sm text-fg-primary placeholder:text-fg-muted/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all duration-200"
              placeholder="admin@email.com"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] text-fg-muted/60 tracking-[0.12em] uppercase">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-line text-sm text-fg-primary placeholder:text-fg-muted/30 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all duration-200"
              placeholder="••••••••"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg font-semibold text-sm bg-accent text-white hover:bg-accent-hover shadow-glow hover:shadow-glow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-fg-muted text-xs hover:text-fg-secondary transition-colors duration-200"
          >
            ← Back to portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
