import type { Metadata } from "next";
import { ContactCta, ServiceList } from "@/components/blocks";
import { PageHeader, Section } from "@/components/ui";
import { getSite } from "@/lib/api";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage() {
  const { services } = await getSite();

  return (
    <>
      <PageHeader title="Services" intro="What I can take on, from a new build to looking after an old one." />
      <Section title="What I do">
        <ServiceList services={services} />
      </Section>
      <ContactCta />
    </>
  );
}
