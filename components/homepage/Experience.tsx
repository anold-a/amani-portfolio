"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { experience } from "@/lib/data";

const AUTO_SCROLL = true;
const AUTO_MS = 6000; 
const IDLE_MS = 8000; 

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Experience() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeRef = useRef(0);
  const hovering = useRef(false);
  const lastInteract = useRef(0);
  const [active, setActive] = useState(0);

  const scrollToIndex = (i: number) => {
    const el = itemRefs.current[i];
    scrollerRef.current?.scrollTo({ top: el?.offsetTop ?? 0, behavior: "smooth" });
  };


  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            const i = Number((en.target as HTMLElement).dataset.i);
            activeRef.current = i;
            setActive(i);
          }
        }
      },
      { root, threshold: 0.6 }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  
  useEffect(() => {
    if (!AUTO_SCROLL || experience.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (hovering.current || Date.now() - lastInteract.current < IDLE_MS) return;
      scrollToIndex((activeRef.current + 1) % experience.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, []);

  const touch = () => (lastInteract.current = Date.now());

  return (
    <section id="exp" className="relative z-10 flex h-screen flex-col">
      
      <header className="shrink-0 border-b border-white/10 px-6 pb-6 pt-10 text-center md:px-12">
        <h2 className="font-display text-3xl font-bold uppercase leading-tight tracking-wide text-white md:text-6xl">
          Experience that brings <span className="text-neutral-400">ideas to life.</span>
        </h2>
      </header>

     
      <div
        ref={scrollerRef}
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
        onWheel={touch}
        onTouchStart={touch}
        onKeyDown={touch}
        className="relative min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto scroll-smooth"
      >
        <ol>
          {experience.map((e, i) => {
            const initials = (e.company ?? "").slice(0, 2).toUpperCase() || "CO";
            return (
              <li
                key={e.id}
                data-i={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="flex min-h-full snap-start items-center px-6 py-10 md:px-12"
              >
                <div className="mx-auto grid w-full max-w-5xl gap-8 md:grid-cols-[1fr_2px_1.7fr] md:gap-10">
                  {/* left: when and where */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {e.period}
                      </h3>
                      <p className="mt-1 text-xs text-white/50">
                        {e.current ? "Current role" : "Completed"}
                        {e.duration ? ` · ${e.duration}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 font-mono text-xs text-white/70">
                        {initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{e.company}</p>
                        {e.location && (
                          <p className="flex items-center gap-1 text-xs text-white/50">
                            <MapPin className="size-3" /> {e.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {(e.workMode || e.employmentType) && (
                      <p className="text-xs text-white/50">
                        {[e.workMode, e.employmentType].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>

                  {/* timeline line with avatar */}
                  <div className="relative hidden self-stretch bg-white/20 md:block">
                    <span
                      className={`absolute left-1/2 top-[62%] -translate-x-1/2 overflow-hidden rounded-full border border-white/20 bg-neutral-900 transition-all duration-500 ${
                        active === i ? "scale-110 ring-2 ring-white/60" : "opacity-60"
                      }`}
                    >
                      <Image src="/icon.jpeg" alt="" width={32} height={32} className="size-8" />
                    </span>
                  </div>

                  {/* right: what you did */}
                  <div>
                    <h3 className="font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
                      {e.role}
                    </h3>

                    <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-white/70 marker:text-white/40">
                      {e.points.map((p) => (
                        <li key={p}>
                          <RichText text={p} />
                        </li>
                      ))}
                    </ul>

                    {e.tags && (
                      <div className="mt-6">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                          Stack
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {e.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* dot nav */}
      {experience.length > 1 && (
        <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 md:flex">
          {experience.map((e, i) => (
            <button
              key={e.id}
              type="button"
              aria-label={`Go to ${e.role}`}
              onClick={() => {
                touch();
                scrollToIndex(i);
              }}
              className={`h-2 w-2 rounded-full transition-all ${
                active === i ? "scale-125 bg-white" : "bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}