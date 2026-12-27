import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";
import { formatDate, posts, readMinutes } from "@/posts";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

const find = async (params: PageProps<"/blog/[slug]">["params"]) => {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await find(params);
  return pageMeta(`/blog/${post.slug}`, post.title, post.excerpt);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await find(params);

  return (
    <>
      <article className="wrap max-w-3xl py-16">
        <p className="eyebrow">
          {post.category} · {formatDate(post.date)} · {readMinutes(post)} min read
        </p>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{post.title}</h1>
        <Image src={post.image} alt={post.imageAlt} width={640} height={400} priority unoptimized className="mt-8 h-auto w-full rounded-2xl" />
        {post.sections.map((s) => (
          <section key={s.text} className="mt-8">
            {s.heading && <h2 className="mb-3 text-xl font-bold">{s.heading}</h2>}
            <p className="text-lg text-muted">{s.text}</p>
          </section>
        ))}
        <Link href="/blog" className="btn-outline mt-10">
          All posts
        </Link>
      </article>
      <ContactCta />
    </>
  );
}
