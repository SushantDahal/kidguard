import Link from "next/link";
import AuthForm from "@/components/auth/AuthForm";

type AuthPageProps = {
  mode: "login" | "register";
};

const pageContent = {
  login: {
    eyebrow: "Secure access",
    title: "Sign in to KidGuard",
    description:
      "Access child safety dashboards, live updates, bus tracking, and school communication in one secure portal.",
    ctaLabel: "New to KidGuard?",
    ctaAction: "Create account",
    actionPath: "/register",
  },
  register: {
    eyebrow: "Create your account",
    title: "Register for KidGuard",
    description:
      "Join schools and parents across Nepal who use KidGuard to keep children safe, informed, and connected.",
    ctaLabel: "Already registered?",
    ctaAction: "Sign in",
    actionPath: "/login",
  },
};

export default function AuthPage({ mode }: AuthPageProps) {
  const content = pageContent[mode];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="relative isolate">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-400 opacity-30 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
          <section className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700 dark:bg-sky-800/40 dark:text-sky-200">
                {content.eyebrow}
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                {content.title}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
                {content.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                >
                  Back to homepage
                </Link>
                <Link
                  href={content.actionPath}
                  className="inline-flex items-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-500"
                >
                  {content.ctaAction}
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/95">
              <div className="mb-8 flex items-center justify-between gap-4 sm:gap-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                    {mode === "login" ? "Welcome back" : "Get started"}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {mode === "login"
                      ? "Sign in to your account"
                      : "Create a new account"}
                  </h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-600 dark:bg-sky-500/15">
                  {mode === "login" ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11V7a4 4 0 10-8 0v4"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 11h16v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M12 12a5 5 0 100-10 5 5 0 000 10z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4 22a8 8 0 0116 0"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>

              <AuthForm mode={mode} />

              <p className="mt-7 text-center text-sm leading-6 text-slate-500 dark:text-slate-400">
                {mode === "login" ? (
                  <>
                    Don’t have an account?{" "}
                    <Link
                      href="/register"
                      className="font-semibold text-sky-600 hover:text-sky-500"
                    >
                      Create one
                    </Link>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-sky-600 hover:text-sky-500"
                    >
                      Sign in
                    </Link>
                  </>
                )}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
