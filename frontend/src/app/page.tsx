import Link from "next/link";
import { AboutTeaser, Approach, ContactCta, Photo, ServiceCards, Stats } from "@/components/blocks";
import { RotatingWord } from "@/components/motion";
import { Section } from "@/components/ui";
import { faq, organisations, profile, rotatingWords } from "@/content";

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <p className="pill inline-block">{profile.role} · Content Creator</p>
          <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">
            Marketing that makes your product <span className="text-orange">easy to understand.</span>
          </h1>
          <p className="mt-6 text-lg">
            I&apos;m {profile.name}. I help brands grow their <RotatingWord words={rotatingWords} />.
          </p>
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
          <p className="absolute left-0 top-8 rounded-xl bg-white px-4 py-3 shadow-lg md:-left-6">
            <strong className="block font-display text-lg text-navy">4+ years</strong>
            <span className="text-xs text-muted">Marketing experience</span>
          </p>
          <p className="absolute bottom-10 right-0 rounded-xl bg-white px-4 py-3 shadow-lg md:-right-6">
            <strong className="block font-display text-lg text-navy">B.Sc. CSE</strong>
            <span className="text-xs text-muted">Technical background</span>
          </p>
        </div>
      </section>

      <div className="wrap pb-14">
        <p className="eyebrow">Where I&apos;ve worked</p>
        <ul className="mt-5 flex flex-wrap gap-4">
          {organisations.map((o) => (
            <li key={o} className="rounded-xl border border-line px-6 py-4 font-display font-bold text-navy">
              {o}
            </li>
          ))}
        </ul>
      </div>

      <Stats />

      <Section eyebrow="Services" title="What I can do for" accent="your brand">
        <ServiceCards />
      </Section>

      <AboutTeaser />
      <Approach />

      <Section eyebrow="FAQ" title="Common" accent="questions">
        <div className="mx-auto max-w-3xl space-y-4">
          {faq.map((f) => (
            <details key={f.question} className="group rounded-2xl border border-line px-6 py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-6 font-semibold text-navy">
                {f.question}
                <span aria-hidden className="text-orange transition-transform group-open:rotate-45">+</span>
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
