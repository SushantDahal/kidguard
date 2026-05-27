"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/firebase/AuthContext";

export default function DashboardRedirect() {
  const { profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!profile) {
      router.push("/login");
      return;
    }

    const role = profile.role;
    const path =
      role === "parent"
        ? "/dashboard/parent"
        : role === "teacher"
          ? "/dashboard/teacher"
          : "/dashboard/administrator";

    router.push(path);
  }, [profile, loading, router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex items-center gap-3">
        <svg
          className="animate-spin h-6 w-6 text-blue-600"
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
        <span className="text-sm text-slate-500">
          Redirecting to your dashboard...
        </span>
      </div>
    </div>
  );
}
