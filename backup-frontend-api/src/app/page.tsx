import Link from "next/link";
import { ContactCta, Experience, PostList, ProjectList, ServiceList, Skills } from "@/components/blocks";
import { Section } from "@/components/ui";
import { getPosts, getProjects, getSite } from "@/lib/api";

export default async function Home() {
  const [site, projects, posts] = await Promise.all([getSite(), getProjects(), getPosts()]);
  const { profile } = site;

  return (
    <>
      <section className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-28">
        <div className="md:col-span-8">
          <p className="label">
            {profile.role} · {profile.location}
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] md:text-7xl">{profile.headline}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn">
              Start a project
            </Link>
            <Link href="/projects" className="link">
              See my work
            </Link>
          </div>
        </div>
        <aside className="self-end md:col-span-4">
          {profile.photo_url && (
            // A plain img lets the photo live on any host without extra config.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo_url} alt={profile.name} className="mb-6 aspect-[4/5] w-full object-cover" />
          )}
          <dl className="divide-y divide-line border-y border-line text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-muted">Status</dt>
              <dd className="font-semibold">{profile.availability}</dd>
            </div>
            {site.skills.map((s) => (
              <div key={s.group} className="flex justify-between gap-6 py-3">
                <dt className="text-muted">{s.group}</dt>
                <dd className="text-right">{s.items.slice(0, 2).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {site.stats.length > 0 && (
        <dl className="wrap flex flex-wrap gap-12 pb-16">
          {site.stats.map((s) => (
            <div key={s.label}>
              <dt className="label">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <Section title="Selected work" note="A few projects and what each one had to solve.">
        <ProjectList projects={projects.filter((p) => p.featured)} />
        <Link href="/projects" className="link mt-8 inline-block">
          All projects
        </Link>
      </Section>

      <Section title="Services">
        <ServiceList services={site.services} />
      </Section>

      <Section title="About">
        <p className="text-xl leading-9">{profile.about[0]}</p>
        <Link href="/about" className="link mt-6 inline-block">
          More about me
        </Link>
        <div className="mt-12">
          <Experience items={site.experience} />
        </div>
      </Section>

      <Section title="Tools I use">
        <Skills skills={site.skills} />
      </Section>

      <Section title="How a project goes">
        <ol className="grid gap-8 sm:grid-cols-2">
          {site.process.map((step, i) => (
            <li key={step.title}>
              <span className="label">Step {i + 1}</span>
              <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Writing">
        <PostList posts={posts.slice(0, 3)} />
        <Link href="/blog" className="link mt-10 inline-block">
          All posts
        </Link>
      </Section>

      <Section title="Questions">
        <div className="divide-y divide-line border-y border-line">
          {site.faq.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-6 font-semibold">
                {f.question}
                <span aria-hidden className="text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-xl text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
