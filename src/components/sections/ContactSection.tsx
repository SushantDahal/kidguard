"use client";

import { useState } from "react";
import { Icons } from "@/lib/icons";
import { useLanguage } from "@/lib/LanguageProvider";
import { saveDemoRequest } from "@/lib/firebase";

export default function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    schoolName: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const contactInfo = [
    {
      icon: Icons.phone,
      title: t.contact.callUs,
      detail: t.contact.phoneValue,
    },
    {
      icon: Icons.mail,
      title: t.contact.emailUs,
      detail: t.contact.emailValue,
    },
    {
      icon: Icons.location,
      title: t.contact.visitUs,
      detail: t.contact.visitValue,
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await saveDemoRequest(formData);
      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        schoolName: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 lg:py-28"
      style={{ background: "var(--section-alt-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Info */}
          <div>
            <span
              className="inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4"
              style={{
                background: "var(--badge-blue-bg)",
                color: "var(--badge-blue-text)",
              }}
            >
              {t.contact.badge}
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              {t.contact.title}
            </h2>
            <p
              className="mb-6 md:mb-8 text-sm md:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.contact.subtitle}
            </p>

            <div className="space-y-3 md:space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 md:gap-4"
                >
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--badge-blue-bg)",
                      color: "var(--btn-primary)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="font-medium text-sm md:text-base"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </div>
                    <div
                      className="text-xs md:text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="rounded-2xl p-6 md:p-8 border shadow-sm"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <h3
              className="text-lg md:text-xl font-bold mb-4 md:mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              {t.contact.formTitle}
            </h3>
            <form className="space-y-3 md:space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder={t.contact.firstName}
                  required
                  className="px-3 md:px-4 py-2.5 md:py-3 border rounded-lg md:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    background: "var(--input-bg)",
                    color: "var(--input-text)",
                    borderColor: "var(--input-border)",
                  }}
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder={t.contact.lastName}
                  required
                  className="px-3 md:px-4 py-2.5 md:py-3 border rounded-lg md:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    background: "var(--input-bg)",
                    color: "var(--input-text)",
                    borderColor: "var(--input-border)",
                  }}
                />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t.contact.schoolEmail}
                required
                className="w-full px-3 md:px-4 py-2.5 md:py-3 border rounded-lg md:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  borderColor: "var(--input-border)",
                }}
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t.contact.phone}
                required
                className="w-full px-3 md:px-4 py-2.5 md:py-3 border rounded-lg md:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  borderColor: "var(--input-border)",
                }}
              />
              <input
                type="text"
                name="schoolName"
                value={formData.schoolName}
                onChange={handleChange}
                placeholder={t.contact.schoolName}
                required
                className="w-full px-3 md:px-4 py-2.5 md:py-3 border rounded-lg md:rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{
                  background: "var(--input-bg)",
                  color: "var(--input-text)",
                  borderColor: "var(--input-border)",
                }}
              />

              {status === "success" && (
                <div
                  className="rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-400"
                  role="alert"
                >
                  Thank you! We'll be in touch shortly.
                </div>
              )}

              {status === "error" && (
                <div
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-400"
                  role="alert"
                >
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-2.5 md:py-3 text-white font-semibold rounded-lg md:rounded-xl transition-all text-sm disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  background: "var(--btn-primary)",
                  boxShadow: "var(--btn-shadow)",
                }}
                onMouseEnter={(e) => {
                  if (status !== "loading")
                    e.currentTarget.style.background = "var(--btn-hover)";
                }}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "var(--btn-primary)")
                }
              >
                {status === "loading" ? "Sending..." : t.contact.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
