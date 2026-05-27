"use client";

import { useAuth } from "@/lib/firebase/AuthContext";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function TeacherDashboardContent() {
  const { profile } = useAuth();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "overview";

  const stats = [
    { label: "Students in Class", value: "18" },
    { label: "Present Today", value: "16" },
    { label: "Absent", value: "2" },
    { label: "Pending Reports", value: 3 },
  ];

  const students = [
    {
      name: "Aarav Dahal",
      attendance: "Present",
      meals: "Ate properly",
      nap: "1.5 hrs",
      alerts: "",
    },
    {
      name: "Anaya Gurung",
      attendance: "Present",
      meals: "Partial",
      nap: "2 hrs",
      alerts: "Mild cough",
    },
    {
      name: "Riya Sharma",
      attendance: "Present",
      meals: "Ate properly",
      nap: "1 hr",
      alerts: "",
    },
    {
      name: "Kabir Adhikari",
      attendance: "Absent",
      meals: "-",
      nap: "-",
      alerts: "",
    },
    {
      name: "Sara Thapa",
      attendance: "Present",
      meals: "Ate properly",
      nap: "1.5 hrs",
      alerts: "",
    },
    {
      name: "Arjun Basnet",
      attendance: "Late",
      meals: "Ate properly",
      nap: "45 min",
      alerts: "",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Good morning, {profile?.displayName?.split(" ")[0] ?? "Teacher"}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4"
          >
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {s.value}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Students Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-4 md:p-5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Student Roster
          </h2>
          <button className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Take Attendance
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="px-4 md:px-5 py-3 font-medium">Student</th>
                <th className="px-4 md:px-5 py-3 font-medium">Attendance</th>
                <th className="px-4 md:px-5 py-3 font-medium">Meals</th>
                <th className="px-4 md:px-5 py-3 font-medium">Nap</th>
                <th className="px-4 md:px-5 py-3 font-medium">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {students.map((student) => (
                <tr
                  key={student.name}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 md:px-5 py-3 font-medium text-slate-900 dark:text-white">
                    {student.name}
                  </td>
                  <td className="px-4 md:px-5 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        student.attendance === "Present"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : student.attendance === "Absent"
                            ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                      }`}
                    >
                      {student.attendance}
                    </span>
                  </td>
                  <td className="px-4 md:px-5 py-3 text-slate-600 dark:text-slate-300">
                    {student.meals}
                  </td>
                  <td className="px-4 md:px-5 py-3 text-slate-600 dark:text-slate-300">
                    {student.nap}
                  </td>
                  <td className="px-4 md:px-5 py-3">
                    {student.alerts ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                        {student.alerts}
                      </span>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">
                        —
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            label: "Send Daily Update",
            desc: "Post photos & activity summary",
            emoji: "📸",
          },
          {
            label: "Record Meal & Nap",
            desc: "Update care details",
            emoji: "🍽️",
          },
          {
            label: "Message Parents",
            desc: "Send announcements",
            emoji: "💬",
          },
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

export default function TeacherDashboard() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full" />
        </div>
      }
    >
      <TeacherDashboardContent />
    </Suspense>
  );
}
