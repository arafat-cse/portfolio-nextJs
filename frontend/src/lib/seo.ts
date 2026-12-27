import type { Metadata } from "next";
import { profile } from "@/content";

/** Title, description, canonical address and link preview for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: profile.name,
      url: path,
      title: `${title} | ${profile.name}`,
      description,
      images: [{ url: profile.photo, width: 400, height: 400, alt: profile.name }],
    },
  };
}
