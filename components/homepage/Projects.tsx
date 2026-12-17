
"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 px-6 pb-32 pt-16 md:px-12">
      <div className="mx-auto max-w-6xl">
      
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
          Selected work
        </p>
        <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] text-white md:text-7xl">
          Things made
          <br />
          with <span className="text-neutral-500">intention.</span>
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
          Digital products, experiments, and ideas brought to life.
        </p>

       
        <div
          aria-hidden="true"
          className="mt-10 h-7 border-y border-white/15 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_7px)]"
        />

       
        <div className="mt-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              01 / Projects
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-white">
              Selected projects
            </h3>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            {pad(projects.length)} Projects
          </p>
        </div>

        
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {projects.map((p) => {
            const primaryLink = p.href ?? p.github;
            return (
              <article
                key={p.name}
                className="group relative flex flex-col rounded-3xl border border-white/10 bg-neutral-900/90 p-4 backdrop-blur"
              >
               
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-neutral-800">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={`${p.name} screenshot`}
                      fill
                      quality={90}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                 
                  {(p.github || p.href) && (
                    <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-neutral-900 transition hover:-translate-y-0.5"
                        >
                          <Code2 size={16} strokeWidth={2.5} /> Code
                        </a>
                      )}
                      {p.href && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
                        >
                          <ExternalLink size={16} strokeWidth={2} /> Live Site
                        </a>
                      )}
                    </div>
                  )}
                </div>

                
                <div className="px-2 pb-24 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">
                    {p.year ? `Project / ${p.year}` : "Project"}
                  </p>
                  <h4 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white">
                    {p.name}
                  </h4>
                  {p.desc && (
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

               
                <div className="absolute bottom-0 left-0 flex h-16 w-[72%] items-center justify-between rounded-bl-3xl rounded-tr-3xl bg-neutral-950 pl-6 pr-5">
                  <span className="font-mono text-sm text-white/80">Selected work</span>
                  {primaryLink && (
                    <a
                      href={primaryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.name}`}
                      className="text-white/70 transition hover:text-white"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}