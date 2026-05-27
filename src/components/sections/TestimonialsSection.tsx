"use client";

import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";
import { names } from "@/lib/translations";

export default function TestimonialsSection() {
  const { t, lang } = useLanguage();
  const localizedNames = names[lang];

  const testimonials = [
    {
      quote: t.testimonials.t1,
      name: localizedNames[0],
      role: t.testimonials.role1,
      rating: 5,
    },
    {
      quote: t.testimonials.t2,
      name: localizedNames[1],
      role: t.testimonials.role2,
      rating: 5,
    },
    {
      quote: t.testimonials.t3,
      name: localizedNames[2],
      role: t.testimonials.role3,
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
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
            {t.testimonials.badge}
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {t.testimonials.title}
          </h2>
          <p
            className="text-sm md:text-lg max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 md:p-8 border shadow-sm"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex mb-4" style={{ color: "var(--star-color)" }}>
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <span key={j} className="w-4 h-4 md:w-5 md:h-5">
                    {Icons.star}
                  </span>
                ))}
              </div>
              <p
                className="italic mb-6 leading-relaxed text-sm md:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div
                    className="font-semibold text-xs md:text-sm truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {testimonial.name}
                  </div>
                  <div
                    className="text-[10px] md:text-xs truncate"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
