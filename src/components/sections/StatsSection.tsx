"use client";

import { useLanguage } from "@/lib/LanguageProvider";

const stats = [
  { value: "50+", key: "schools" },
  { value: "10,000+", key: "children" },
  { value: "500+", key: "cameras" },
  { value: "99.9%", key: "uptime" },
];

export default function StatsSection() {
  const { t } = useLanguage();

  return (
    <section
      className="relative py-12 md:py-16"
      style={{ background: "var(--stats-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          {stats.map((s, i) => (
            <div
              key={s.key}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${i * 100}ms`,
                animationFillMode: "backwards",
              }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {s.value}
              </div>
              <div className="text-blue-100 text-xs sm:text-sm mt-1">
                {t.stats[s.key as keyof typeof t.stats]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
