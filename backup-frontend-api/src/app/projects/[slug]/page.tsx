import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks";
import { PageHeader, Section } from "@/components/ui";
import { getProject } from "@/lib/api";

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProject((await params).slug);
  const facts = [
    ["Year", String(project.year)],
    ["Role", project.role],
    ["Stack", project.stack.join(", ")],
  ];

  return (
    <>
      <PageHeader title={project.title} intro={project.summary} />
      <div className="wrap pb-14">
        <dl className="grid gap-6 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="label">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex gap-6">
          {project.live_url && (
            <a className="link" href={project.live_url} target="_blank" rel="noreferrer">
              Visit site
            </a>
          )}
          {project.repo_url && (
            <a className="link" href={project.repo_url} target="_blank" rel="noreferrer">
              Source code
            </a>
          )}
        </div>
        {project.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.image_url} alt={`Screenshot of ${project.title}`} className="mt-10 w-full border border-line" />
        )}
      </div>
      {(["problem", "solution", "outcome"] as const).map((key) => (
        <Section key={key} title={key[0].toUpperCase() + key.slice(1)}>
          <p className="max-w-2xl text-lg leading-8">{project[key]}</p>
        </Section>
      ))}
      <ContactCta />
    </>
  );
}
