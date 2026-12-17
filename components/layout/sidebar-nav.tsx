"use client";

import {
  Backpack,
  Briefcase,
  CircleUser,
  FileText,
  Mail,
  Newspaper,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { usePanel, type PanelId } from "@/components/panels/panel-context";

type NavLink =
  | { label: string; icon: LucideIcon; panel: PanelId } 
  | { label: string; icon: LucideIcon; file: string }; 

const navGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Personal",
    links: [
      { label: "bio", panel: "bio", icon: CircleUser },
      { label: "experience", panel: "experience", icon: Plane },
      { label: "contact", panel: "contact", icon: Mail },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "projects", panel: "projects", icon: Briefcase },
      { label: "certificates", panel: "certificates", icon: Newspaper },
    ],
  },
  {
    title: "Behind the Scenes",
    links: [
      { label: "CV", file: "/cv.pdf", icon: Backpack }, 
      { label: "Resume", file: "/resume.pdf", icon: FileText }, 
    ],
  },
];

const linkClass =
  "flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white";

export function SidebarNav() {
  const { active, open } = usePanel(); // hook goes inside the component

  return (
    <nav
      aria-label="Sections"
      className="fixed left-7 top-8 z-20 hidden w-56 before:absolute before:-left-3.5 before:bottom-0 before:top-1 before:border-l before:border-white/20 lg:block"
    >
      {navGroups.map((group) => (
        <div key={group.title} className="mb-6 last:mb-0">
          <p className="text-[15px] font-semibold text-white">{group.title}</p>
          <ul className="ml-3.5 mt-1">
            {group.links.map((link) => {
              const Icon = link.icon;
              const isActive = "panel" in link && link.panel === active;

              return (
                <li
                  key={link.label}
                  className="relative py-2 pl-9 before:absolute before:left-0 before:top-0 before:h-1/2 before:w-6 before:rounded-bl-xl before:border-b before:border-l before:border-white/20 after:absolute after:bottom-0 after:left-0 after:top-1/2 after:border-l after:border-white/20 last:after:hidden"
                >
                  {"panel" in link ? (
                    <button
                      type="button"
                      onClick={() => open(link.panel)}
                      aria-current={isActive ? "page" : undefined}
                      className={`${linkClass} ${isActive ? "!text-white" : ""}`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}