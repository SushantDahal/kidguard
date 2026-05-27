"use client";

import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";

export default function CtaSection() {
  const { t } = useLanguage();
  const guarantees = [t.cta.noCredit, t.cta.freeTrial, t.cta.cancel];

  return (
    <section
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{ background: "var(--cta-bg)" }}
    >
      <div className="absolute top-10 left-10 w-48 md:w-64 h-48 md:h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-56 md:w-80 h-56 md:h-80 bg-cyan-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
          {t.cta.title}{" "}
          <span className="text-cyan-200">{t.cta.titleHighlight}</span>?
        </h2>
        <p className="text-blue-100 text-sm md:text-lg sm:text-xl mb-8 md:mb-10 max-w-2xl mx-auto">
          {t.cta.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
          <button className="px-6 md:px-10 py-3 md:py-4 bg-white text-blue-700 font-bold rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-sm md:text-lg">
            {t.cta.ctaPrimary}
          </button>
          <button className="px-6 md:px-10 py-3 md:py-4 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-all text-sm md:text-lg">
            {t.cta.ctaSecondary}
          </button>
        </div>

        <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-blue-200 text-xs md:text-sm">
          {guarantees.map((g) => (
            <div key={g} className="flex items-center gap-2">
              <span className="text-green-300 shrink-0">{Icons.check}</span>
              <span>{g}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
