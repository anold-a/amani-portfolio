import { Backpack, Briefcase, CircleUser, FileText, LucideIcon, Mail, Newspaper, Plane } from "lucide-react";
import Link from "next/link";
import { useState } from "react";


const menuGroups: {
  title: string;
  links: { label: string; href: string; icon: LucideIcon }[];
}[] = [
  {
    title: "Personal",
    links: [
      { label: "bio", href: "/bio", icon: CircleUser },
      { label: "experience", href: "/experience", icon: Plane },
      { label: "contact", href: "/contact", icon: Mail },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "projects", href: "/projects", icon: Briefcase },
      { label: "certificates", href: "/cerificates", icon: Newspaper },
    ],
  },
  {
    title: "Behind the Scenes",
    links: [
      { label: "CV", href: "/cv", icon: Backpack },
      { label: "Resume", href: "/resume", icon: FileText },
    ],
  },
];

export default function MenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-6 top-6 z-40">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-12 items-center justify-center gap-1 rounded-xl border border-white/10 bg-neutral-900 transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="h-2.5 w-2 rounded-sm bg-white" />
        <span className="h-2.5 w-2 rounded-sm bg-white" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-white/10 bg-neutral-900 p-4">
          {menuGroups.map((group) => (
            <div key={group.title} className="mb-3 last:mb-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                {group.title}
              </p>
              <ul className="mt-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm text-white/80 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}