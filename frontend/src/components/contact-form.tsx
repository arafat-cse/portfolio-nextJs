"use client";

import { profile, services } from "@/content";

/** No server: submitting opens the visitor's email app with the message filled in. */
export function ContactForm() {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("subject") || "Enquiry"} from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block text-sm font-semibold">
        Your name
        <input name="name" required autoComplete="name" className="field font-normal" />
      </label>
      <label className="block text-sm font-semibold">
        What do you need?
        <select name="subject" defaultValue="" className="field font-normal">
          <option value="">Choose one (optional)</option>
          {services.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
          <option>Job opportunity</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Message
        <textarea name="message" rows={6} required className="field font-normal" />
      </label>
      <button type="submit" className="btn">
        Open in email app
      </button>
      <p className="text-sm text-muted">
        Nothing opens? Write to{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        .
      </p>
    </form>
  );
}
