import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ClientLogo, ContactCta, Stats } from "@/components/blocks";
import { PageHeader } from "@/components/ui";
import { clients, industries, reviews } from "@/content";

export const metadata: Metadata = pageMeta(
  "/clients",
  "Clients",
  "Trust Machinery, Automated Home Automation and Glowin BD: where Farjana Easmin Mim has done marketing work.",
);

export default function ClientsPage() {
  return (
    <>
      <PageHeader title="Clients" intro="Where my marketing experience comes from." />
      <ul className="wrap grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((c) => (
          <li key={c.name} className="card text-center">
            <div className="grid h-28 place-items-center rounded-xl bg-white px-4">
              <ClientLogo client={c} />
            </div>
            <h2 className="mt-5 text-lg font-bold">{c.name}</h2>
            <p className="mt-1 text-sm text-muted">{c.sector}</p>
          </li>
        ))}
      </ul>
      <section className="wrap pb-16">
        <h2 className="text-center text-3xl font-bold">Industries served</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {industries.map((i) => (
            <li key={i.name} className="card">
              <h3 className="text-lg font-bold">{i.name}</h3>
              <p className="mt-3 text-muted">{i.work}</p>
            </li>
          ))}
        </ul>
      </section>
      {reviews.length > 0 && (
        <section className="wrap pb-16">
          <h2 className="text-center text-3xl font-bold">Client reviews</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.name} className="card">
                <blockquote className="text-muted">{r.text}</blockquote>
                <p className="mt-4 font-semibold">{r.name}</p>
                <p className="text-sm text-muted">{r.company}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Stats />
      <ContactCta />
    </>
  );
}
