import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { education, profile, services, siteUrl } from "@/content";
import "./globals.css";

const heading = Poppins({ variable: "--font-heading", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

const title = `${profile.name} | ${profile.role} in Dhaka`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  authors: [{ name: profile.name }],
  twitter: { card: "summary" },
};

/** Tells search engines who this site is about. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Mirpur, Dhaka", addressCountry: "BD" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: services.flatMap((s) => (s.icon === "code" ? [] : s.points)),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="btn sr-only focus:not-sr-only focus:absolute focus:z-30 focus:m-3">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
