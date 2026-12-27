import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Approach, ContactCta, Education, Experience, Photo, Stats } from "@/components/blocks";
import { PageHeader, Section } from "@/components/ui";
import { profile } from "@/content";

export const metadata: Metadata = pageMeta(
  "/about",
  "About",
  "Farjana Easmin Mim is a digital marketing manager in Dhaka with 4+ years across B2B machinery, smart home automation and lifestyle brands.",
);

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`About ${profile.name}`} intro={`${profile.role} based in ${profile.location}.`} />
      <div className="wrap grid items-center gap-12 py-16 md:grid-cols-12">
        <div className="mx-auto w-full max-w-sm md:col-span-5">
          <Photo priority />
        </div>
        <div className="space-y-5 text-lg text-muted md:col-span-7">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <Stats />
      <Section eyebrow="Career" title="Work" accent="experience">
        <Experience />
      </Section>
      <Approach />
      <Section eyebrow="Study" title="My" accent="education">
        <Education />
      </Section>
      <ContactCta />
    </>
  );
}
