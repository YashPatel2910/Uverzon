"use client";

import { useState } from "react";
import Reveal from "@/components/anim/Reveal";
import Icon from "@/components/ui/Icon";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-[var(--line-strong)] bg-white px-4 py-3 text-ink placeholder:text-ink-3 transition-colors focus:border-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-black/5";
const labelClass = "block text-sm font-medium text-ink-2";

const contactItems = [
  { key: "email", label: "Email", icon: "chat" },
  { key: "phone", label: "Phone", icon: "bolt" },
  { key: "address", label: "Locations", icon: "globe" },
];

export default function ContactForm({ company }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "job-seeker",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setStatus({ type: "success", message: json.message });
      setForm({ name: "", email: "", phone: "", type: "job-seeker", message: "" });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: info */}
          <Reveal from="up">
            <span className="eyebrow">Get in touch</span>
            <h2 className="mt-5 h-display text-3xl sm:text-4xl lg:text-5xl">
              Let&apos;s start your journey.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">
              Whether you&apos;re a job seeker or an employer, our team is ready
              to help. We respond within 24 hours.
            </p>

            <dl className="mt-8 space-y-3">
              {contactItems.map((it) => (
                <div
                  key={it.key}
                  className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-white p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ink)] text-white">
                    <Icon name={it.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-ink-3">
                      {it.label}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {company?.[it.key]}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right: form */}
          <Reveal from="up" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--line)] bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="jane@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="type" className={labelClass}>
                    I am a
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className={`${fieldClass} appearance-none`}
                  >
                    <option value="job-seeker">Job Seeker</option>
                    <option value="employer">Employer</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="Tell us about your goals..."
                  />
                </div>
              </div>

              {status.message && (
                <p
                  className={`mt-5 flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : "bg-red-50 text-red-700 ring-1 ring-red-200"
                  }`}
                >
                  <Icon
                    name={status.type === "success" ? "check" : "spark"}
                    className="h-4 w-4 shrink-0"
                  />
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary mt-6 w-full disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send Message"}
                {!loading && <Icon name="arrow" className="h-4 w-4" />}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
