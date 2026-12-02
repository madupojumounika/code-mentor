import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import GoogleAuthButton from "../components/GoogleAuthButton";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaCheckCircle } from "react-icons/fa";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await registerUser({ name, email, password });
      login(data.token, {
        _id: data.userId || data._id,
        name: data.name,
        email: data.email || email,
        targetRole: data.targetRole,
        preferredLanguage: data.preferredLanguage,
      });
      navigate("/dashboard");
    } catch (err) {
      if (!err.response) {
        setError(
          "Cannot reach API server. The backend may be waking up or blocked by CORS — please retry in a few seconds."
        );
      } else {
        setError(err.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-cream-100 dark:bg-obsidian-950 flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-4xl grid md:grid-cols-12 bg-cream-50 dark:bg-obsidian-900 border border-cream-300 dark:border-obsidian-700 rounded-3xl shadow-editorial-lg overflow-hidden">
        <div className="hidden md:flex md:col-span-5 flex-col justify-between p-8 bg-stone-900 dark:bg-obsidian-850 text-cream-50 border-r border-obsidian-800">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ember-400 mb-3">
              Free Account
            </span>
            <h2 className="text-3xl font-extrabold leading-tight">
              Train smarter for your next engineering role.
            </h2>
            <p className="mt-3 text-sm text-stone-300 leading-relaxed">
              Track your 350+ DSA Sheet progress, solve problems on LeetCode or our IDE,
              and get clear complexity feedback.
            </p>
          </div>

          <ul className="space-y-3 text-xs text-stone-300">
            <li className="flex items-center gap-2.5">
              <FaCheckCircle className="text-ember-400 shrink-0" />
              Save sheet progress, bookmarks &amp; personal notes
            </li>
            <li className="flex items-center gap-2.5">
              <FaCheckCircle className="text-ember-400 shrink-0" />
              Unlock timed Mock Interviews
            </li>
            <li className="flex items-center gap-2.5">
              <FaCheckCircle className="text-ember-400 shrink-0" />
              Track streaks &amp; global leaderboard rank
            </li>
          </ul>
        </div>

        <form onSubmit={handleRegister} className="md:col-span-7 p-8 sm:p-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-cream-50">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400 mb-7">
            Start practicing in seconds — no credit card required.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <FaUser className="absolute left-3.5 top-3.5 text-stone-400 text-sm" />
                <input
                  type="text"
                  placeholder="Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-stone-900 dark:text-cream-50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-ember-500 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-3.5 text-stone-400 text-sm" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-stone-900 dark:text-cream-50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-ember-500 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3.5 text-stone-400 text-sm" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password (min 6 chars)"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-cream-100 dark:bg-obsidian-850 border border-cream-300 dark:border-obsidian-700 text-stone-900 dark:text-cream-50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-ember-500 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-stone-400 hover:text-ember-600 dark:hover:text-ember-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs font-medium">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full mt-6 py-3 text-sm">
            {loading ? "Creating account..." : "Create Free Account"}
          </Button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-cream-300 dark:bg-obsidian-800" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-cream-300 dark:bg-obsidian-800" />
          </div>

          <GoogleAuthButton mode="signup" onError={setError} />

          <p className="text-sm text-stone-500 dark:text-stone-400 text-center mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-ember-600 dark:text-ember-400 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
