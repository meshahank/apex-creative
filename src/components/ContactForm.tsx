"use client";

import { useState } from "react";
import { studio } from "@/lib/content";

const budgets = ["Under £10k", "£10k – £25k", "£25k – £50k", "£50k+", "Not sure yet"];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: budgets[1],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const mailtoHref = `mailto:${studio.email}?subject=${encodeURIComponent(
    `Project enquiry — ${form.company || form.name || "new project"}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n—\n${form.name}\n${form.company}\nBudget: ${form.budget}`
  )}`;

  if (sent) {
    return (
      <div className="form-status" role="status">
        <p className="mono status-label">Demo form — nothing was sent</p>
        <h3>Thank you, {form.name || "friend"}.</h3>
        <p>
          Your brief was captured in this browser only. This is a demonstration
          site, so no message leaves this page and nothing is stored.
        </p>
        <p>
          To start a real conversation, write to us directly at{" "}
          <a href={mailtoHref}>{studio.email}</a> — the details you entered are
          prefilled for you.
        </p>
        <button type="button" className="text-btn" onClick={() => setSent(false)}>
          ← Edit the brief
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field-grid">
        <div className="field">
          <label htmlFor="name" className="mono">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Morgan"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="email" className="mono">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="company" className="mono">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or organisation"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="budget" className="mono">Indicative budget</label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
          >
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message" className="mono">The project</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="What are you building, who is it for, and what does success look like? Timings welcome."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-dark">
          Send the brief <span aria-hidden="true">↗</span>
        </button>
        <p className="form-hint">
          Demo form — nothing is transmitted. Prefer email?{" "}
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
        </p>
      </div>
    </form>
  );
}
