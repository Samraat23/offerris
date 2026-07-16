"use client";

import { useState } from "react";
import { IconCheck } from "@/components/ui/Icons";

const BUDGETS = ["Under $10k", "$10k – $25k", "$25k – $50k", "$50k+"];
const SERVICES = [
  "Website Design & Development",
  "Mobile App Development",
  "SEO",
  "Email Marketing",
  "Social Media Marketing",
  "Custom Web Application",
  "WordPress Development",
  "UI/UX Design",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICES[0],
    budget: BUDGETS[0],
    message: "",
  });

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-panel flex h-full min-h-[420px] flex-col items-center justify-center gap-4 rounded-[2rem] p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan/15 text-cyan">
          <IconCheck className="h-6 w-6" />
        </span>
        <h2 className="font-display text-2xl font-semibold text-ink">Message received.</h2>
        <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
          Thanks, {values.name.split(" ")[0] || "there"}. A strategist will respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel flex flex-col gap-6 rounded-[2rem] p-7 md:p-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={values.name}
            onChange={handleChange("name")}
            placeholder="Jordan Blake"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={values.email}
            onChange={handleChange("email")}
            placeholder="jordan@company.com"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-company" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Company
        </label>
        <input
          id="contact-company"
          type="text"
          value={values.company}
          onChange={handleChange("company")}
          placeholder="Company name"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-service" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Service Interested In
          </label>
          <select
            id="contact-service"
            value={values.service}
            onChange={handleChange("service")}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink focus:border-cyan/50 focus:outline-none"
          >
            {SERVICES.map((service) => (
              <option key={service} value={service} className="bg-bg-elevated">
                {service}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-budget" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            value={values.budget}
            onChange={handleChange("budget")}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink focus:border-cyan/50 focus:outline-none"
          >
            {BUDGETS.map((budget) => (
              <option key={budget} value={budget} className="bg-bg-elevated">
                {budget}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Project Details
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={values.message}
          onChange={handleChange("message")}
          placeholder="Tell us what you're building and what success looks like."
          className="resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-cyan/50 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-2 rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-4 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
      >
        Send Project Details
      </button>
    </form>
  );
}
