import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHeader, Section } from "@/components/ui";
import { getSite } from "@/lib/api";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { profile, services } = await getSite();

  return (
    <>
      <PageHeader title="Contact" intro="Tell me what you are trying to do. A few lines are enough to start." />
      <Section title="Send a message" note={`Or write to ${profile.email}${profile.phone ? `, ${profile.phone}` : ""}.`}>
        <ContactForm subjects={services.map((s) => s.title)} />
      </Section>
    </>
  );
}
