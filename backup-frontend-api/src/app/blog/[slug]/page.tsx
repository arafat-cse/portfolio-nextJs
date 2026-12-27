import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPost } from "@/lib/api";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);

  return (
    <article className="wrap max-w-3xl py-16 md:py-24">
      <p className="label">
        {post.category} · {formatDate(post.published_at)} · {post.read_minutes} min read
      </p>
      <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{post.title}</h1>
      <div className="mt-10 space-y-5 text-lg leading-8">
        {/* Blank line separates blocks; "## " starts a subheading. */}
        {post.body.split(/\n\s*\n/).map((block, i) =>
          block.startsWith("## ") ? (
            <h2 key={i} className="pt-4 text-2xl font-semibold">
              {block.slice(3)}
            </h2>
          ) : (
            <p key={i} className="whitespace-pre-line">
              {block}
            </p>
          ),
        )}
      </div>
      <Link href="/blog" className="link mt-12 inline-block">
        Back to all posts
      </Link>
    </article>
  );
}
