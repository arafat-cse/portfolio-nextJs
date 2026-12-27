"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/clients", label: "Clients" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95">
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display text-xl font-extrabold text-white">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-primary text-base text-white">M</span>
          <span>
            FARJANA<span className="text-accent">.</span>
          </span>
        </Link>
        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-4 border-b border-line bg-bg px-5 py-5 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 text-[15px] font-medium ${active ? "border-accent" : "border-transparent hover:text-accent"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="btn hidden md:inline-flex">
          Hire me
        </Link>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
    </header>
  );
}
