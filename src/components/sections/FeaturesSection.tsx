"use client";

import { features } from "@/lib/data";
import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";
import { featureTitles } from "@/lib/translations";

export default function FeaturesSection() {
  const { t, lang } = useLanguage();
  const titles = featureTitles[lang];

  return (
    <section
      id="features"
      className="relative scroll-mt-16 py-16 sm:py-20 lg:py-28"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <span
            className="inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4"
            style={{
              background: "var(--badge-blue-bg)",
              color: "var(--badge-blue-text)",
            }}
          >
            {t.features.badge}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {t.features.title}{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {t.features.titleHighlight}
            </span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-sm md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.features.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="feature-card rounded-xl md:rounded-2xl p-4 md:p-6 border"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div
                className={`w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 ${feature.color}`}
                style={{ background: feature.bgColor }}
              >
                {Icons[feature.iconKey]}
              </div>
              <h3
                className="text-sm md:text-lg font-bold mb-1 md:mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {titles[index] ?? feature.title}
              </h3>
              <p
                className="text-xs md:text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.featureCards[index] ?? feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
