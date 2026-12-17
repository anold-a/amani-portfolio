"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

// keep this hex the same as the color you pass to drawFace in Rain
const HOVER_LINK = "hover:border-[#22c55e] hover:bg-[#22c55e] hover:text-neutral-950";
const HOVER_ICON = "hover:border-[#22c55e] hover:bg-[#22c55e]";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
      <Link
        href="/"
        aria-label="Home"
        className={`group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur transition-colors ${HOVER_ICON}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-sky-400 transition-colors group-hover:text-neutral-950"
          fill="currentColor"
        >
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
      </Link>

      <nav
        aria-label="Main"
        className="rounded-2xl border border-white/10 bg-neutral-900/90 p-1.5 backdrop-blur"
      >
        <ul className="flex gap-1.5">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative block rounded-lg border border-white/10 px-3.5 py-2 text-sm font-medium transition-colors ${HOVER_LINK} ${
                    active ? "bg-white/10 text-white" : "bg-white/4 text-white/70"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white transition-colors group-hover:bg-neutral-950" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}