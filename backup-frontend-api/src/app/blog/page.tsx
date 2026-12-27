import type { Metadata } from "next";
import { PostList } from "@/components/blocks";
import { PageHeader, Section } from "@/components/ui";
import { getPosts } from "@/lib/api";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHeader title="Blog" intro="Short notes from building and maintaining web apps." />
      <Section title="Posts">
        <PostList posts={posts} />
      </Section>
    </>
  );
}
