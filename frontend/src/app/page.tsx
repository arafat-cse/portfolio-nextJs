import type { Metadata } from "next";
import Link from "next/link";
import { AboutTeaser, Approach, ContactCta, Photo, ServiceCards, Stats, Clients } from "@/components/blocks";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { faq, profile } from "@/content";

const meta = pageMeta("/", "Digital Marketing Manager in Dhaka", profile.intro);
export const metadata: Metadata = { ...meta, title: { absolute: `${profile.name} | Digital Marketing Manager in Dhaka` } };

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <p className="pill inline-block !text-xs sm:!text-sm">{profile.role} · Dhaka</p>
          {/* Always three lines: the size scales with the screen so no line wraps. */}
          <h1 className="mt-6 whitespace-nowrap text-[length:clamp(1.3rem,6.7vw,2.75rem)] font-extrabold md:text-[length:clamp(1.9rem,3.8vw,3rem)]">
            <span className="block">Digital marketing that</span>
            <span className="block">makes your product</span>
            <span className="block text-accent">easy to understand.</span>
          </h1>
          <p className="mt-6 text-lg">I&apos;m {profile.name}. I plan campaigns, write the copy and edit the videos.</p>
          <p className="mt-3 max-w-xl text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn">
              Get in touch
            </Link>
            <Link href="/services" className="btn-outline">
              View my services
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:col-span-5">
          <Photo priority />
          <p className="absolute left-0 top-8 rounded-xl border border-line bg-surface px-4 py-3 shadow-lg md:-left-6">
            <strong className="block font-display text-lg text-white">4+ years</strong>
            <span className="text-xs text-muted">Marketing experience</span>
          </p>
          <p className="absolute bottom-10 right-0 rounded-xl border border-line bg-surface px-4 py-3 shadow-lg md:-right-6">
            <strong className="block font-display text-lg text-white">B.Sc. CSE</strong>
            <span className="text-xs text-muted">Technical background</span>
          </p>
        </div>
      </section>

      <Clients />

      <Stats />

      <Section eyebrow="Services" title="Marketing" accent="services">
        <ServiceCards />
      </Section>

      <AboutTeaser />
      <Approach />

      <Section eyebrow="FAQ" title="Common" accent="questions">
        <div className="mx-auto max-w-3xl space-y-4">
          {faq.map((f) => (
            <details key={f.question} className="group rounded-2xl border border-line px-6 py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-6 font-semibold text-white">
                {f.question}
                <span aria-hidden className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
