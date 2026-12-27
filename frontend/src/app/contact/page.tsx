import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/ui";
import { profile, whatsapp } from "@/content";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact",
  "Contact Farjana Easmin Mim, digital marketing manager in Mirpur, Dhaka, by email, phone or WhatsApp.",
);

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro="For a marketing role or a project, send a few lines." />
      <div className="wrap grid gap-10 py-16 md:grid-cols-12">
        <div className="card md:col-span-7">
          <ContactForm />
        </div>
        <ul className="space-y-4 md:col-span-5">
          {[
            ["Email", profile.email, `mailto:${profile.email}`],
            ["Phone", profile.phone, `tel:${profile.phone.replace(/[^+\d]/g, "")}`],
            ["WhatsApp", "Send a message", whatsapp],
          ].map(([label, text, href]) => (
            <li key={label} className="card">
              <p className="eyebrow">{label}</p>
              <a href={href} className="mt-1 block break-words font-semibold text-white">{text}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
