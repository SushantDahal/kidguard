"use client";

import { useAuth } from "@/lib/firebase/AuthContext";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ParentDashboardContent() {
  const { profile } = useAuth();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "overview";

  const stats = [
    { label: "Children Registered", value: 2 },
    { label: "Today's Attendance", value: "✓ Both Present" },
    { label: "Pending Messages", value: 1 },
    { label: "Upcoming Events", value: 3 },
  ];

  const childrenData = [
    {
      name: "Aarav Dahal",
      class: "Montessori - Level 2",
      status: "Present",
      meals: "Ate properly",
      sleep: "Napped 1.5 hrs",
      photo: "A",
    },
    {
      name: "Anaya Dahal",
      class: "Montessori - Level 1",
      status: "Present",
      meals: "Partial",
      sleep: "Napped 2 hrs",
      photo: "A",
    },
  ];

  const recentActivities = [
    {
      time: "10:30 AM",
      text: "Aarav participated in drawing class 🎨",
      type: "activity",
    },
    { time: "10:15 AM", text: "New photo of Anaya uploaded 📷", type: "photo" },
    { time: "9:45 AM", text: "Bus ETA: 5 min away 🚌", type: "bus" },
    { time: "8:30 AM", text: "Anaya arrived at school ✓", type: "attendance" },
    { time: "8:25 AM", text: "Aarav arrived at school ✓", type: "attendance" },
  ];

  const handle = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Welcome back, {profile?.displayName?.split(" ")[0] ?? "Parent"}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Here's your children's day at school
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
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Children Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {childrenData.map((child) => (
          <div
            key={child.name}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 md:p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                {child.photo}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-900 dark:text-white truncate">
                  {child.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {child.class}
                </p>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                {child.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="text-base">🍽️</span>
                <span>{child.meals}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="text-base">😴</span>
                <span>{child.sleep}</span>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={handle}
                className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950/30 dark:text-blue-400 dark:hover:bg-blue-950/50 font-medium transition-colors"
              >
                Live Feed
              </button>
              <button
                onClick={handle}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 font-medium transition-colors"
              >
                Message Teacher
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 md:p-5">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
          Recent Activity
        </h2>
        <div className="space-y-3">
          {recentActivities.map((activity, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-slate-700 dark:text-slate-200">
                  {activity.text}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ParentDashboard() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full" />
        </div>
      }
    >
      <ParentDashboardContent />
    </Suspense>
  );
}
