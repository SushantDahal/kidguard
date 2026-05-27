"use client";

import { useLanguage } from "@/lib/LanguageProvider";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 md:pt-16 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "var(--hero-bg)" }}
      />
      <div
        className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl"
        style={{ background: "rgba(59,130,246,0.15)" }}
      />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "rgba(6,182,212,0.15)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 md:space-y-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: "var(--badge-blue-bg)",
                color: "var(--badge-blue-text)",
              }}
            >
              <svg
                className="w-4 h-4 text-red-400"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <circle cx="8" cy="8" r="3" />
                <circle
                  cx="8"
                  cy="8"
                  r="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              {t.hero.badge}
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>{" "}
              & School Safety System
            </h1>

            <p
              className="text-base md:text-lg lg:text-xl leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button
                className="px-6 md:px-8 py-3 md:py-4 text-white font-semibold rounded-full text-sm md:text-lg transition-all hover:scale-105"
                style={{
                  background: "var(--btn-primary)",
                  boxShadow: "var(--btn-shadow)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--btn-hover)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "var(--btn-primary)")
                }
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                className="px-6 md:px-8 py-3 md:py-4 font-semibold rounded-full text-sm md:text-lg transition-all"
                style={{
                  border: "2px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--btn-primary)";
                  e.currentTarget.style.color = "var(--btn-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            <div
              className="flex flex-wrap items-center gap-4 md:gap-6 text-xs md:text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              {[t.hero.trial, t.hero.noHardware, t.hero.support].map((text) => (
                <div key={text} className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-500 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-float mx-auto lg:mx-0">
            <div
              className="relative rounded-2xl shadow-2xl p-4 md:p-6 border"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center justify-center">
                <div className="relative w-40 md:w-48 h-80 md:h-96 bg-gray-900 rounded-[2rem] border-4 border-gray-700 shadow-xl overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-20 h-4 md:h-5 bg-gray-700 rounded-b-lg z-10" />
                  <div className="absolute top-5 md:top-6 left-0 right-0 bottom-0 bg-gradient-to-b from-blue-500 to-blue-900">
                    <div className="p-2 md:p-3 space-y-1.5 md:space-y-2 mt-3 md:mt-4">
                      <div className="flex items-center gap-2 mb-2 md:mb-3">
                        <div className="w-5 h-5 md:w-6 md:h-6 bg-white/20 rounded-full" />
                        <div className="text-white text-[9px] md:text-xs font-bold">
                          KidGuard
                        </div>
                      </div>
                      {[
                        { bg: "bg-white/15", text: "Live: Classroom A" },
                        { bg: "bg-green-500/20", text: "✓ Arrived 8:45 AM" },
                        {
                          bg: "bg-blue-500/20",
                          text: "📷 New photo from teacher",
                        },
                        { bg: "bg-amber-500/20", text: "🚌 Bus 5 min away" },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className={`${item.bg} rounded-lg p-1.5 md:p-2`}
                        >
                          <div className="text-white text-[8px] md:text-[10px]">
                            {item.text}
                          </div>
                        </div>
                      ))}
                      <div className="bg-white/10 rounded-lg p-1.5 md:p-2 mt-1 md:mt-2">
                        <div className="text-white text-[8px] md:text-[10px]">
                          Meal: Ate properly 👍
                        </div>
                      </div>
                      <div className="flex items-center gap-1 justify-center mt-1">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-1 h-1 bg-white/60 rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-2 md:-top-3 -right-2 md:-right-3 bg-green-500 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-bold shadow-lg">
                LIVE
              </div>
              <div className="absolute -bottom-2 md:-bottom-3 -left-2 md:-left-3 bg-blue-600 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-bold shadow-lg">
                50+ Schools
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
