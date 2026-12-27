"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95">
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display text-xl font-extrabold text-navy">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-navy text-base text-white">M</span>
          <span>
            FARJANA<span className="text-orange-bright">.</span>
          </span>
        </Link>
        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-4 border-b border-line bg-white px-5 py-5 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 text-[15px] font-medium ${active ? "border-orange-bright" : "border-transparent hover:text-orange"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="btn hidden md:inline-flex">
          Hire me
        </Link>
        <button type="button" className="text-sm font-semibold text-navy md:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
