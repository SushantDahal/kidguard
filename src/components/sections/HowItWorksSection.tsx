"use client";

import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";

export default function HowItWorksSection() {
  const { t } = useLanguage();

  const steps = [
    {
      step: "01",
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
      color: "from-blue-500 to-blue-600",
    },
    {
      step: "02",
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
      color: "from-cyan-500 to-cyan-600",
    },
    {
      step: "03",
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
      color: "from-teal-500 to-teal-600",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-16 sm:py-20 lg:py-28"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <span
            className="inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4"
            style={{
              background: "var(--badge-cyan-bg)",
              color: "var(--badge-cyan-text)",
            }}
          >
            {t.howItWorks.badge}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {t.howItWorks.title}{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              {t.howItWorks.titleHighlight}
            </span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-sm md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((item, i) => (
            <div
              key={i}
              className="relative animate-fade-in-up"
              style={{
                animationDelay: `${i * 150}ms`,
                animationFillMode: "backwards",
              }}
            >
              <div
                className="rounded-2xl p-6 md:p-8 border shadow-sm hover:shadow-lg transition-all h-full"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div
                  className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4 md:mb-5 text-white font-bold text-lg md:text-xl`}
                >
                  {item.step}
                </div>
                <h3
                  className="text-lg md:text-xl font-bold mb-2 md:mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm md:text-base leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-1/2 -right-4 md:-right-5"
                  style={{ color: "var(--accent)" }}
                >
                  {Icons.arrowRight}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
