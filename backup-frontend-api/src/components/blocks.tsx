import Link from "next/link";
import { formatDate, type PostSummary, type Project, type Site } from "@/lib/api";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {projects.map((p) => (
        <li key={p.slug}>
          <Link href={`/projects/${p.slug}`} className="group grid gap-2 py-7 sm:grid-cols-[5rem_1fr]">
            <span className="label pt-2">{p.year}</span>
            <span>
              <h3 className="text-2xl font-semibold group-hover:text-accent">{p.title}</h3>
              <span className="mt-2 block max-w-xl text-muted">{p.summary}</span>
              <span className="label mt-4 block">{p.stack.join(" / ")}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return <p className="text-muted">No posts yet.</p>;
  return (
    <ul className="space-y-10">
      {posts.map((post) => (
        <li key={post.slug}>
          <p className="label">
            {post.category} · {formatDate(post.published_at)} · {post.read_minutes} min read
          </p>
          <h3 className="mt-2 text-2xl font-semibold">
            <Link href={`/blog/${post.slug}`} className="hover:text-accent">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-xl text-muted">{post.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}

export function ServiceList({ services }: { services: Site["services"] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {services.map((s) => (
        <li key={s.title} className="border-t border-line py-6">
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="mt-2 text-muted">{s.description}</p>
          <ul className="mt-4 space-y-1 text-sm">
            {s.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden className="text-accent">—</span>
                {point}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function Experience({ items }: { items: Site["experience"] }) {
  return (
    <ol className="space-y-8">
      {items.map((e) => (
        <li key={e.period} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
          <span className="label pt-1">{e.period}</span>
          <div>
            <h3 className="text-lg font-semibold">
              {e.title}, {e.place}
            </h3>
            <p className="mt-1 text-muted">{e.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Skills({ skills }: { skills: Site["skills"] }) {
  return (
    <dl className="grid gap-6 sm:grid-cols-3">
      {skills.map((s) => (
        <div key={s.group}>
          <dt className="label">{s.group}</dt>
          <dd className="mt-2 leading-8">{s.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactCta() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="wrap flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-xl text-3xl font-semibold md:text-4xl">Have something that needs building or fixing?</h2>
        <Link href="/contact" className="btn">
          Send a message
        </Link>
      </div>
    </section>
  );
}
