import Link from "next/link";
import { profile, services, whatsapp } from "@/content";

const tel = profile.phone.replace(/[^+\d]/g, "");

export function Footer() {
  return (
    <>
      <footer className="border-t border-line bg-[#080c18] text-sm text-white/75">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">{profile.name}</p>
            <p className="mt-2">
              {profile.role}, {profile.location}
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Quick links</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/clients" className="hover:text-white">Clients</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Services</p>
            <ul className="mt-3 space-y-2">
              {services.map((s) => (
                <li key={s.title}>{s.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Contact</p>
            <ul className="mt-3 space-y-2 break-words">
              <li><a href={`mailto:${profile.email}`} className="hover:text-white">{profile.email}</a></li>
              <li><a href={`tel:${tel}`} className="hover:text-white">{profile.phone}</a></li>
              <li><a href={whatsapp} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="wrap py-5">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </footer>
      <a href="#main" aria-label="Back to top" className="fixed bottom-24 right-6 z-30 grid size-11 place-items-center rounded-full bg-primary text-lg text-white shadow-lg">
        ↑
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#1fbe5b] text-white shadow-lg"
      >
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
          <path d="M4 20l1.300-4A8.500 8.500 0 1 1 8 18.700L4 20z" />
          <path d="M9 8.500c-.500 3 3 6.500 6 6.500l1-1.500-2.200-1-1 1c-1.200-.500-2-1.300-2.500-2.500l1-1-1-2.200L9 8.500z" />
        </svg>
      </a>
    </>
  );
}
