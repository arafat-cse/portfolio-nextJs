import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Section } from "@/components/ui";
import { approach, clients, education, experience, facts, organisations, profile, services, tags, whatsapp } from "@/content";

export function Photo({ priority }: { priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-[#ede9fe]">
      {/* multiply blends the photo's white backdrop into the panel colour */}
      <Image src={profile.photo} alt={profile.name} width={400} height={400} priority={priority} className="h-auto w-full mix-blend-multiply" />
    </div>
  );
}

export function ClientLogo({ client }: { client: (typeof clients)[number] }) {
  return client.logo ? (
    <Image src={client.logo} alt={client.name} width={160} height={80} className="max-h-20 w-auto object-contain" />
  ) : (
    <span className="text-center font-display font-bold text-bg">{client.name}</span>
  );
}

export function Clients() {
  // Up to five fit in a still row; more than that slides by itself.
  const slide = clients.length > 5;
  const items = slide ? [...clients, ...clients] : clients;
  return (
    <div className="wrap pb-14 text-center">
      <h2 className="eyebrow">Brands I&apos;ve worked with</h2>
      <div className={slide ? "marquee mt-6" : "mt-6"}>
        <ul className={slide ? "" : "flex flex-wrap justify-center gap-y-4"}>
          {items.map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= clients.length}
              className="mr-4 grid h-24 w-40 shrink-0 place-items-center rounded-xl bg-white px-4 py-3 sm:w-48"
            >
              <ClientLogo client={c} />
            </li>
          ))}
        </ul>
      </div>
      <Link href="/clients" className="btn-outline mt-8">
        See all clients
      </Link>
    </div>
  );
}

export function Stats() {
  return (
    <div className="bg-soft">
      <div className="wrap py-14">
        <dl className="grid gap-8 rounded-2xl bg-brand px-6 py-10 text-center sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/75">{f.label}</dt>
              <dd className="font-display text-4xl font-extrabold text-white">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function ServiceCards({ detailed }: { detailed?: boolean }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${detailed ? "" : "lg:grid-cols-4"}`}>
      {services.map((s) => (
        <li key={s.title} className="card transition hover:-translate-y-1">
          <span className="inline-flex rounded-xl bg-soft p-3 text-accent">
            <Icon name={s.icon} />
          </span>
          <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
          <p className="mt-2 text-sm text-muted">{s.description}</p>
          {detailed ? (
            <ul className="mt-4 space-y-2 text-sm">
              {s.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden className="text-accent">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          ) : (
            <Link href="/services" className="mt-5 inline-block text-sm font-semibold text-accent">
              Learn more <span aria-hidden>→</span>
              <span className="sr-only"> about {s.title}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function AboutTeaser() {
  return (
    <section>
      <div className="wrap grid items-center gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="mx-auto w-full max-w-sm md:col-span-5">
          <Photo />
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow">About me</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Creative work with a <span className="text-accent">technical background</span>
          </h2>
          {profile.about.slice(0, 2).map((p) => (
            <p key={p} className="mt-4 text-muted">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-3">
            {tags.map((t) => (
              <li key={t} className="pill">
                {t}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn mt-8">
            More about me
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <Section eyebrow="My approach" title="Four steps from idea to" accent="impact" soft>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {approach.map((step, i) => (
          <li key={step.title} className="relative text-center">
            {i < approach.length - 1 && <span aria-hidden className="absolute left-1/2 top-6 hidden h-0.5 w-[calc(100%+2.5rem)] bg-primary lg:block" />}
            <span className="relative inline-flex size-13 items-center justify-center rounded-full border-4 border-bg bg-primary font-display text-sm font-bold text-white">
              0{i + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Experience() {
  return (
    <div className="card mx-auto max-w-3xl">
      <p className="eyebrow">{experience.period}</p>
      <h3 className="mt-2 text-xl font-bold">{experience.title}</h3>
      <p className="mt-1 text-sm font-semibold text-muted">{organisations.join(" · ")}</p>
      <ul className="mt-5 space-y-3">
        {experience.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span aria-hidden className="text-accent">✓</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Education() {
  return (
    <div className="card mx-auto max-w-3xl text-center">
      <h3 className="text-lg font-bold">{education.degree}</h3>
      <p className="mt-1 text-muted">{education.school}</p>
    </div>
  );
}

export function ContactCta() {
  return (
    <section className="wrap py-16 md:py-20">
      <div className="rounded-3xl bg-brand px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">Need help with your marketing?</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/80">For a marketing role or a project, send a message.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn">
            Contact me
          </Link>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="btn-outline border-white hover:bg-white/15">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
