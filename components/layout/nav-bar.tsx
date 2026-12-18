"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CornerDownLeft, Search, type LucideIcon } from "lucide-react";
import { usePanel, type PanelId } from "@/components/panels/panel-context";
import { navGroups } from "./sidebar-nav"; 

type BarLink =
  | { label: string; href: string }
  | { label: string; panel: PanelId };


const barLinks: BarLink[] = [
  { label: "Home", href: "/" },
  { label: "About", panel: "bio" },
  { label: "Work", panel: "projects" },
  { label: "Contact", panel: "contact" },
];

type Item = {
  label: string;
  group: string;
  icon: LucideIcon;
  tint: string; 
  description: string;
  panel?: PanelId;
  file?: string;
};


const META: Record<string, { tint: string; description: string }> = {
  bio: {
    tint: "from-teal-500 to-emerald-800",
    description: "A little about me, my life, and the things I aspire to do.",
  },
  experience: {
    tint: "from-blue-500 to-indigo-700",
    description: "Where I've worked and what I've learned along the way.",
  },
  contact: {
    tint: "from-green-500 to-emerald-800",
    description: "Say hello or talk about an opportunity.",
  },
  projects: {
    tint: "from-violet-500 to-purple-800",
    description: "Selected work, experiments, and things I have built.",
  },
  certificates: {
    tint: "from-orange-400 to-amber-700",
    description: "Courses and certifications I've completed.",
  },
  CV: {
    tint: "from-sky-500 to-blue-800",
    description: "My curriculum vitae as a PDF.",
  },
  Resume: {
    tint: "from-rose-500 to-pink-800",
    description: "A one-page summary of my experience.",
  },
};

const FALLBACK_META = {
  tint: "from-slate-500 to-slate-800",
  description: "",
};


const ITEMS: Item[] = navGroups.flatMap((group) =>
  group.links.map((link) => {
    const meta = META[link.label] ?? FALLBACK_META;
    return {
      label: link.label,
      group: group.title,
      icon: link.icon,
      tint: meta.tint,
      description: meta.description,
      panel: "panel" in link ? link.panel : undefined,
      file: "file" in link ? link.file : undefined,
    };
  })
);

const HOVER_LINK = "hover:border-[#22c55e] hover:bg-[#22c55e] hover:text-neutral-950";
const HOVER_ICON = "hover:border-[#22c55e] hover:bg-[#22c55e]";

export default function NavBar() {
  const pathname = usePathname();
  const { active, open: openPanel } = usePanel();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter((i) =>
      `${i.label} ${i.group} ${i.description}`.toLowerCase().includes(q)
    );
  }, [query]);

  const selected: Item | undefined = results[index];

  const openPalette = () => {
    setQuery("");
    setIndex(0);
    setOpen(true);
  };

  const close = () => setOpen(false);

  const go = useCallback(
    (item: Item) => {
      setOpen(false);
      if (item.panel) {
        openPanel(item.panel);
      } else if (item.file) {
        window.open(item.file, "_blank", "noopener,noreferrer");
      }
    },
    [openPanel]
  );


  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) setOpen(false);
        else openPalette();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);


  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && selected) {
        e.preventDefault();
        go(selected);
      }
    };

    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, results, selected, go]);

 
  useEffect(() => {
    if (!open) return;
    document.getElementById(`cmd-item-${index}`)?.scrollIntoView({ block: "nearest" });
  }, [open, index]);

  const SelectedIcon = selected?.icon;
  const typeOf = (item: Item) => (item.panel ? "Panel" : "File");

  return (
    <>
      <div className="fixed bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 lg:flex">
        <button
          type="button"
          aria-label="Open search"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={openPalette}
          className={`group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur transition-colors ${HOVER_ICON}`}
        >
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
        </button>

        <nav
          aria-label="Main"
          className="rounded-2xl border border-white/10 bg-neutral-900/90 p-1.5 backdrop-blur"
        >
          <ul className="flex gap-1.5">
            {barLinks.map((link) => {
              const isPanel = "panel" in link;
              const isActive = isPanel
                ? link.panel === active
                : pathname === link.href && !active;
              const className = `group relative block rounded-lg border border-white/10 px-3.5 py-2 text-sm font-medium transition-colors ${HOVER_LINK} ${
                isActive ? "bg-white/10 text-white" : "bg-white/4 text-white/70"
              }`;
              const dot = isActive && (
                <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white transition-colors group-hover:bg-neutral-950" />
              );

              return (
                <li key={link.label}>
                  {isPanel ? (
                    <button
                      type="button"
                      onClick={() => openPanel(link.panel)}
                      aria-current={isActive ? "page" : undefined}
                      className={className}
                    >
                      {link.label}
                      {dot}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={className}
                    >
                      {link.label}
                      {dot}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[8vh]">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/95 shadow-2xl backdrop-blur-xl"
          >
            
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
              <Search className="h-5 w-5 shrink-0 text-white/60" aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                placeholder="Search sections..."
                aria-label="Search sections"
                aria-controls="cmd-list"
                aria-activedescendant={selected ? `cmd-item-${index}` : undefined}
                className="w-full bg-transparent text-lg text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>

            <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
             
             <div
  id="cmd-list"
  role="listbox"
  aria-label="Results"
  className="max-h-104 overflow-y-auto p-3 scrollbar-thin [scrollbar-color:rgba(255,255,255,0.25)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
>
                {results.length === 0 && (
                  <p className="px-3 py-10 text-center text-sm text-white/50">
                    No results for &ldquo;{query}&rdquo;
                  </p>
                )}

                {navGroups.map((group) => {
                  const items = results.filter((i) => i.group === group.title);
                  if (items.length === 0) return null;

                  return (
                    <div key={group.title} className="mb-3 last:mb-0">
                      <p className="px-3 pb-1.5 pt-2 text-xs font-medium text-white/45">
                        {group.title}
                      </p>
                      {items.map((item) => {
                        const i = results.indexOf(item);
                        const Icon = item.icon;
                        const isSelected = i === index;
                        const isCurrent = !!item.panel && item.panel === active;

                        return (
                        <button
  key={item.label}
  id={`cmd-item-${i}`}
  type="button"
  role="option"
  aria-selected={isSelected}
  onMouseEnter={() => setIndex(i)}
  onClick={() => go(item)}
  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors ${
    isSelected
      ? "border-white/6 bg-white/6"
      : "border-transparent"
  }`}
>
  <span
    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br ${item.tint}`}
  >
    <Icon className="h-4 w-4 text-white" strokeWidth={1.5} aria-hidden="true" />
  </span>
  <span className="flex-1 truncate text-sm font-medium capitalize text-white">
    {item.label}
  </span>
  <span
    className={`text-xs ${isSelected ? "text-sky-300" : "text-white/45"}`}
  >
    {isCurrent ? "Current" : typeOf(item)}
  </span>
</button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              
              <div className="hidden flex-col p-4 md:flex">
                {selected && SelectedIcon ? (
                  <>
                    <div
                      className={`relative aspect-video overflow-hidden rounded-xl bg-linear-to-br ${selected.tint}`}
                    >
                      <div className="absolute inset-0 bg-black/25" />
                      <div className="relative flex h-full flex-col justify-between p-4">
                        <div className="flex items-start justify-between">
                          <span className="rounded-md border border-white/30 bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            AA
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                            Arnold Amani &middot; {selected.group}
                          </span>
                        </div>
                        <div className="flex items-end justify-between gap-3">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
                              {selected.group}
                            </p>
                            <p className="mt-1 text-2xl font-bold capitalize leading-tight text-white">
                              {selected.label}
                            </p>
                            <span className="mt-2 block h-0.5 w-10 rounded bg-amber-200/80" />
                            <p className="mt-2 text-[10px] uppercase tracking-widest text-white/70">
                              A personal portfolio
                            </p>
                          </div>
                          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15">
                            <SelectedIcon className="h-7 w-7 text-white" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-medium text-white/50">{selected.group}</p>
                    <p className="mt-1 text-lg font-semibold capitalize text-white">
                      {selected.label}
                    </p>
                    <p className="mt-1.5 text-sm text-white/60">{selected.description}</p>

                    <dl className="mt-4 text-xs">
                      <div className="flex justify-between border-t border-white/10 py-2.5">
                        <dt className="text-white/50">Type</dt>
                        <dd className="font-medium text-white/90">{typeOf(selected)}</dd>
                      </div>
                      <div className="flex justify-between border-y border-white/10 py-2.5">
                        <dt className="text-white/50">Opens</dt>
                        <dd className="font-medium text-white/90">
                          {selected.panel ? `${selected.panel} panel` : selected.file}
                        </dd>
                      </div>
                    </dl>
                  </>
                ) : (
                  <div className="flex-1" />
                )}

                <div className="mt-auto flex justify-end pt-4">
                  <div className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 p-1.5 pr-4 text-xs">
                    <button
                      type="button"
                      disabled={!selected}
                      onClick={() => selected && go(selected)}
                      className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-medium text-white disabled:opacity-40"
                    >
                      Open
                      <kbd className="flex h-5 w-6 items-center justify-center rounded border border-white/20 bg-white/10">
                        <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                      </kbd>
                    </button>
                    <button
                      type="button"
                      onClick={close}
                      className="flex items-center gap-2 font-medium text-white/70 hover:text-white"
                    >
                      Close
                      <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">
                        esc
                      </kbd>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}