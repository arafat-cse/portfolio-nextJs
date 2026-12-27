"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-lg font-semibold">
          {name}
        </Link>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="text-sm md:hidden"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            id="nav"
            aria-label="Main"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b border-line bg-paper px-5 py-5 md:static md:flex md:flex-row md:gap-7 md:border-0 md:p-0`}
          >
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm ${active ? "font-semibold text-accent" : "text-muted hover:text-ink"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <button type="button" onClick={toggleTheme} className="rounded-sm border border-line px-3 py-1 text-sm">
            Theme
          </button>
        </div>
      </div>
    </header>
  );
}
