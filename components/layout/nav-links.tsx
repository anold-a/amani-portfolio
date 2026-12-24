"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePanel } from "@/components/panels/panel-context";
import { navGroups } from "./sidebar-nav";

const descriptions: Record<string, string> = {
  Personal: "A little about me, my life, and the things I aspire to do.",
  Explore: "Things I build, ideas I explore, and thoughts I share.",
  "Behind the Scenes": "The tools I use and the details behind this website.",
};

const linkClass =
  "flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-[#22c55e]";

function Logo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-sky-400 transition-[color,rotate] duration-500 ease-out group-hover:rotate-90 group-hover:text-neutral-950"
      fill="currentColor"
    >
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </svg>
  );
}

export function MobileNav() {
  const { active, open: openPanel } = usePanel();
  const [open, setOpen] = useState(false);

  
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      {!open && (
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          className="group fixed bottom-4 left-1/2 z-30 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur transition-colors hover:border-[#22c55e] hover:bg-[#22c55e]"
        >
          <Logo />
        </button>
      )}

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-neutral-900/95 p-3 backdrop-blur"
          >
            <div className="relative flex items-center justify-center pb-3 pt-1">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute left-1 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-white/80 hover:text-[#22c55e]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Close
              </button>
              <span className="group">
                <Logo />
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {navGroups.map((group) => (
                <section
                  key={group.title}
                  className="rounded-xl border border-white/10 bg-white/4 p-4"
                >
                  <h2 className="text-base font-semibold text-white">{group.title}</h2>
                  {descriptions[group.title] && (
                    <p className="mt-1 text-xs text-white/65">{descriptions[group.title]}</p>
                  )}
                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => {
                      const Icon = link.icon;
                      const isActive = "panel" in link && link.panel === active;

                      return (
                        <li key={link.label}>
                          {"panel" in link ? (
                            <button
                              type="button"
                              aria-current={isActive ? "page" : undefined}
                              onClick={() => {
                                setOpen(false);
                                openPanel(link.panel);
                              }}
                              className={`${linkClass} ${isActive ? "text-white!" : ""}`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                              {link.label}
                            </button>
                          ) : (
                            <a
                              href={link.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={linkClass}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                              {link.label}
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}