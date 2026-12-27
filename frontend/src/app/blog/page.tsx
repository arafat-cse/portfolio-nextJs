import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/blocks";
import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { posts, readMinutes } from "@/posts";

export const metadata: Metadata = pageMeta(
  "/blog",
  "Digital marketing blog",
  "Short, practical notes on Facebook page marketing, product videos and paid ads for small businesses.",
);

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Digital marketing blog" intro="Short, practical notes on social media, video and paid ads." />
      <ul className="wrap grid gap-6 py-16 md:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug} className="card flex flex-col">
            <p className="eyebrow">
              {p.category} · {readMinutes(p)} min read
            </p>
            <h2 className="mt-3 text-lg font-bold">
              <Link href={`/blog/${p.slug}`} className="hover:underline">
                {p.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm text-muted">{p.excerpt}</p>
          </li>
        ))}
      </ul>
      <ContactCta />
    </>
  );
}
