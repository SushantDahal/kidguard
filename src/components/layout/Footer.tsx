"use client";

import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  const footerLinks = {
    product: [
      { href: "#features", label: t.footer.features },
      { href: "#", label: t.footer.pricing },
      { href: "#", label: t.footer.demo },
      { href: "#", label: t.footer.faq },
    ],
    company: [
      { href: "#", label: t.footer.about },
      { href: "#", label: t.footer.blog },
      { href: "#", label: t.footer.careers },
      { href: "#contact", label: t.footer.contact },
    ],
    legal: [
      { href: "#", label: t.footer.privacy },
      { href: "#", label: t.footer.terms },
      { href: "#", label: t.footer.security },
    ],
  };

  const socialLinks = [
    { icon: Icons.facebook, label: "Facebook" },
    { icon: Icons.twitter, label: "Twitter" },
    { icon: Icons.instagram, label: "Instagram" },
  ];

  return (
    <footer
      style={{ backgroundColor: "var(--bg-footer)", color: "white" }}
      className="py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                {Icons.logo}
              </div>
              <span className="text-lg font-bold">
                Kid<span className="text-blue-400">Guard</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--footer-text, #9ca3af)" }}
            >
              {t.footer.description}
            </p>
          </div>

          {(["product", "company", "legal"] as const).map((section) => (
            <div key={section}>
              <h4
                className="font-semibold mb-4 text-sm uppercase tracking-wider"
                style={{ color: "#d1d5db" }}
              >
                {t.footer[section]}
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: "#9ca3af" }}>
                {footerLinks[section].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-blue-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "#1f2937" }}
        >
          <p className="text-sm" style={{ color: "#6b7280" }}>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex gap-4">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: "#1f2937" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#2563eb")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#1f2937")
                }
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
