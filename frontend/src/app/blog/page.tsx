import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/blocks";
import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { formatDate, posts, readMinutes } from "@/posts";

export const metadata: Metadata = pageMeta(
  "/blog",
  "Digital marketing blog",
  "Short, practical notes on Facebook page marketing, product videos and paid ads for small businesses.",
);

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Digital marketing blog" intro="Short, practical notes on social media, video and paid ads." />
      <ul className="wrap grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
            <Link href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden>
              <Image src={p.image} alt="" width={640} height={400} unoptimized className="h-auto w-full" />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs text-muted">
                <span className="mr-2 rounded-full bg-primary px-3 py-1 font-semibold text-white">{p.category}</span>
                {formatDate(p.date)} · {readMinutes(p)} min read
              </p>
              <h2 className="mt-4 text-lg font-bold">
                <Link href={`/blog/${p.slug}`} className="hover:text-accent">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm text-muted">{p.excerpt}</p>
              <Link href={`/blog/${p.slug}`} className="btn mt-6 self-start">
                Read article<span className="sr-only">: {p.title}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <ContactCta />
    </>
  );
}
