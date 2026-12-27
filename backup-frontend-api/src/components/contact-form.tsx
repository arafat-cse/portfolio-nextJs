"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

type Errors = Partial<Record<string, string[]>>;

const fields = [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone or WhatsApp (optional)", type: "tel", required: false, autoComplete: "tel" },
];

export function ContactForm({ subjects }: { subjects: string[] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setErrors({});
    setFailure("");

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (res.status === 422) setErrors((await res.json()).errors);
      else if (res.status === 429) setFailure("Too many messages. Please try again in a minute.");
      else setFailure("The message could not be sent. Please email me instead.");
    } catch {
      setFailure("No connection to the server. Please email me instead.");
    }
    setStatus("idle");
  }

  const error = (name: string) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1 text-sm text-danger">
        {errors[name]?.[0]}
      </p>
    );
  const a11y = (name: string) => ({
    id: name,
    name,
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="text-sm font-semibold">
            {f.label}
          </label>
          <input {...a11y(f.name)} type={f.type} required={f.required} autoComplete={f.autoComplete} />
          {error(f.name)}
        </div>
      ))}
      <div>
        <label htmlFor="subject" className="text-sm font-semibold">
          What do you need?
        </label>
        <select {...a11y("subject")} defaultValue="">
          <option value="">Choose one (optional)</option>
          {[...subjects, "Something else"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {error("subject")}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea {...a11y("message")} rows={6} required minLength={10} maxLength={3000} />
        {error("message")}
      </div>
      {/* Honeypot for bots, hidden from people and screen readers. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="min-h-6">
        {status === "sent" && "Thanks, your message arrived. I will reply by email."}
        {failure && <span className="text-danger">{failure}</span>}
      </p>
    </form>
  );
}
