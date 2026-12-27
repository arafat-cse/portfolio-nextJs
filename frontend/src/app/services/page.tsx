import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Approach, ContactCta, ServiceCards } from "@/components/blocks";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMeta(
  "/services",
  "Digital marketing services",
  "Marketing strategy, content writing, video editing, social media and digital advertising by Farjana Easmin Mim in Dhaka.",
);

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
