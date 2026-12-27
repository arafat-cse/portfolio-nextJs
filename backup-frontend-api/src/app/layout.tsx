import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getSite } from "@/lib/api";
import "./globals.css";

const heading = Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"] });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });
const code = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSite();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: `${profile.name}, ${profile.role}`, template: `%s | ${profile.name}` },
    description: profile.intro,
  };
}

// Applies a saved theme before first paint, so the page does not flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { profile } = await getSite();

  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${code.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="btn sr-only focus:not-sr-only focus:absolute focus:z-30 focus:m-3">
          Skip to content
        </a>
        <Header name={profile.name} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer profile={profile} />
      </body>
    </html>
  );
}
