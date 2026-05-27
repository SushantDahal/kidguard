"use client";

import { useAuth } from "@/lib/firebase/AuthContext";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AdminDashboardContent() {
  const { profile } = useAuth();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "overview";

  const stats = [
    { label: "Total Students", value: "156", change: "+12 this month" },
    { label: "Total Teachers", value: "18", change: "2 new this month" },
    { label: "Cameras Online", value: "24/24", change: "100% uptime" },
    { label: "Buses Tracking", value: "4", change: "All active" },
  ];

  const recentRegistrations = [
    {
      name: "Sunshine Montessori",
      type: "School",
      date: "Today",
      status: "Active",
    },
    {
      name: "Little Stars Daycare",
      type: "Daycare",
      date: "Yesterday",
      status: "Active",
    },
    {
      name: "Bright Future Academy",
      type: "School",
      date: "3 days ago",
      status: "Pending",
    },
  ];

  const cameraStatus = [
    { location: "Classroom A", status: "Online", lastActive: "Now" },
    { location: "Classroom B", status: "Online", lastActive: "Now" },
    { location: "Playground", status: "Online", lastActive: "2 min ago" },
    { location: "Main Gate", status: "Offline", lastActive: "1 hour ago" },
    { location: "Bus Parking", status: "Online", lastActive: "Now" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Welcome back, {profile?.displayName?.split(" ")[0] ?? "Admin"}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4"
          >
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
              {stat.label}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Registrations */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 md:p-5">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
            Recent School Registrations
          </h2>
          <div className="space-y-3">
            {recentRegistrations.map((reg) => (
              <div key={reg.name} className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {reg.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {reg.type} &middot; {reg.date}
                  </p>
                </div>
                <span
                  className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    reg.status === "Active"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                  }`}
                >
                  {reg.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Camera Status */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Camera Status
            </h2>
            <span className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              4/5 Online
            </span>
          </div>
          <div className="space-y-2">
            {cameraStatus.map((cam) => (
              <div
                key={cam.location}
                className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      cam.status === "Online" ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm text-slate-700 dark:text-slate-200">
                    {cam.location}
                  </span>
                </div>
                <span className="text-xs text-slate-400">{cam.lastActive}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            label: "Add New School",
            desc: "Register a new institution",
            emoji: "🏫",
          },
          { label: "View Reports", desc: "Analytics & insights", emoji: "📊" },
          { label: "System Settings", desc: "Configure platform", emoji: "⚙️" },
        ].map((action) => (
          <button
            key={action.label}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-left hover:shadow-sm transition-shadow"
          >
            <span className="text-2xl">{action.emoji}</span>
            <h3 className="font-semibold text-slate-900 dark:text-white mt-2 text-sm">
              {action.label}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {action.desc}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full" />
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
