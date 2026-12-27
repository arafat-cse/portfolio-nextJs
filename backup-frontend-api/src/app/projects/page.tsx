import type { Metadata } from "next";
import { ContactCta, ProjectList } from "@/components/blocks";
import { PageHeader } from "@/components/ui";
import { getProjects } from "@/lib/api";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader title="Projects" intro="Each one with the problem, what I built and how it turned out." />
      <div className="wrap pb-20">
        <ProjectList projects={projects} />
      </div>
      <ContactCta />
    </>
  );
}
