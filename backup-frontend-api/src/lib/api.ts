import { notFound } from "next/navigation";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";

export type Profile = {
  sample: boolean;
  name: string;
  role: string;
  headline: string;
  intro: string;
  about: string[];
  availability: string;
  location: string;
  email: string;
  phone: string;
  photo_url: string;
  resume_url: string;
  socials: { label: string; url: string }[];
};

export type Site = {
  profile: Profile;
  stats: { value: string; label: string }[];
  skills: { group: string; items: string[] }[];
  services: { title: string; description: string; points: string[] }[];
  experience: { period: string; title: string; place: string; description: string }[];
  process: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: number;
  stack: string[];
  problem: string;
  solution: string;
  outcome: string;
  image_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
};

export type PostSummary = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  published_at: string;
  read_minutes: number;
};

export type Post = PostSummary & { body: string };

/** Pages are cached and refreshed at most once a minute. */
async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API ${path} failed with ${res.status}`);
  return (await res.json()).data as T;
}

export const getSite = () => get<Site>("/site");
export const getProjects = () => get<Project[]>("/projects");
export const getProject = (slug: string) => get<Project>(`/projects/${encodeURIComponent(slug)}`);
export const getPosts = () => get<PostSummary[]>("/posts");
export const getPost = (slug: string) => get<Post>(`/posts/${encodeURIComponent(slug)}`);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
