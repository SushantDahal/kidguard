"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, loginUser, saveUserProfile } from "@/lib/firebase";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    role: "parent",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "register") {
        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
          throw new Error("Passwords do not match");
        }

        const credential = await registerUser(
          formData.email,
          formData.password,
          formData.name,
        );

        // Save user profile to Firestore
        await saveUserProfile({
          uid: credential.user.uid,
          email: formData.email,
          displayName: formData.name,
          role: formData.role as "parent" | "teacher" | "administrator",
        });

        router.push("/");
      } else {
        const credential = await loginUser(formData.email, formData.password);
        // Wrap in a small delay to let AuthContext onAuthStateChanged fire
        setTimeout(async () => {
          // Fetch profile to determine role-based redirect
          const { getUserProfile } = await import("@/lib/firebase/firestore");
          const userProfile = await getUserProfile(credential.user.uid);
          const role = userProfile?.role ?? "parent";
          const dashboardPath =
            role === "parent"
              ? "/dashboard/parent"
              : role === "teacher"
                ? "/dashboard/teacher"
                : "/dashboard/administrator";
          router.push(dashboardPath);
        }, 300);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      {mode === "register" && (
        <>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Full name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              placeholder="Your full name"
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Role
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
            >
              <option value="parent">Parent</option>
              <option value="teacher">Teacher</option>
              <option value="administrator">School Administrator</option>
            </select>
          </label>
        </>
      )}

      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        Email address
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="hello@example.com"
          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
          required
        />
      </label>

      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        Password
        <div className="relative mt-2">
          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="absolute inset-y-0 right-3 flex items-center rounded-full p-2 text-slate-500 transition hover:text-slate-900 dark:hover:text-slate-100"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M17.94 17.94A10.97 10.97 0 0112 19.5c-4.8 0-8.88-3.2-10.36-7.5a10.94 10.94 0 012.18-3.68"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M1 1l22 22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.88 9.88A3 3 0 0114.12 14.12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.72 16.72a9.03 9.03 0 01-8.94 0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M1.5 12.5C3.02 7.38 7.28 4 12 4c4.72 0 8.98 3.38 10.5 8.5-1.52 5.12-5.78 8.5-10.5 8.5-4.72 0-8.98-3.38-10.5-8.5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </label>

      {mode === "register" && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Confirm password
          <div className="relative mt-2">
            <input
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((current) => !current)}
              className="absolute inset-y-0 right-3 flex items-center rounded-full p-2 text-slate-500 transition hover:text-slate-900 dark:hover:text-slate-100"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M17.94 17.94A10.97 10.97 0 0112 19.5c-4.8 0-8.88-3.2-10.36-7.5a10.94 10.94 0 012.18-3.68"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M1 1l22 22"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.88 9.88A3 3 0 0114.12 14.12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.72 16.72a9.03 9.03 0 01-8.94 0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M1.5 12.5C3.02 7.38 7.28 4 12 4c4.72 0 8.98 3.38 10.5 8.5-1.52 5.12-5.78 8.5-10.5 8.5-4.72 0-8.98-3.38-10.5-8.5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </label>
      )}

      {error && (
        <div
          className="rounded-3xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800/50 dark:bg-red-950/30 dark:text-red-400"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="flex items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
          <span>
            {mode === "login" ? "Remember me" : "Send me product updates"}
          </span>
        </label>
        {mode === "login" ? (
          <button
            type="button"
            className="font-semibold text-sky-600 hover:text-sky-500"
          >
            Forgot password?
          </button>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-3xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-200 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-sky-500/20"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            {mode === "login" ? "Signing in..." : "Creating account..."}
          </span>
        ) : mode === "login" ? (
          "Sign in"
        ) : (
          "Create account"
        )}
      </button>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
        {mode === "login"
          ? "Secure access for parents, teachers, and school staff."
          : "Create a secure account for KidGuard and start monitoring your child’s day."}
      </div>
    </form>
  );
}
