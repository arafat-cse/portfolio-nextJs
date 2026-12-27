import type { Metadata } from "next";
import { Approach, ContactCta, ServiceCards } from "@/components/blocks";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" intro="Marketing work I take on, from the plan to the finished creative." />
      <div className="wrap py-16">
        <ServiceCards detailed />
      </div>
      <Approach />
      <ContactCta />
    </>
  );
}
