import type { Metadata } from "next";
import { ContactCta, Experience, Skills } from "@/components/blocks";
import { PageHeader, Section } from "@/components/ui";
import { getSite } from "@/lib/api";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const { profile, experience, skills } = await getSite();

  return (
    <>
      <PageHeader title={`About ${profile.name}`} intro={`${profile.role} based in ${profile.location}.`} />
      <Section title="Background">
        <div className="max-w-2xl space-y-5 text-lg leading-8">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {profile.resume_url && (
          <a href={profile.resume_url} className="link mt-8 inline-block">
            Download CV
          </a>
        )}
      </Section>
      <Section title="Experience">
        <Experience items={experience} />
      </Section>
      <Section title="Tools I use">
        <Skills skills={skills} />
      </Section>
      <ContactCta />
    </>
  );
}
