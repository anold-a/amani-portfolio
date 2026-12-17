import Image from "next/image";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certs } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Certs() {
  if (certs.length === 0) return null;

  return (
    <section id="certs" className="relative z-10 px-6 pb-32 pt-16 md:px-12">
      <div className="mx-auto max-w-6xl">
      
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
          Continuous path
        </p>
        <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] text-white md:text-7xl">
          Always
          <br />
          <span className="text-neutral-500">learning.</span>
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
          Verified technical credentials and interactive simulation programs.
        </p>

        
        <div
          aria-hidden="true"
          className="mt-10 h-7 border-y border-white/15 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_7px)]"
        />

      
        <div className="mt-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              01 / Certificates
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-white">
              Credentials
            </h3>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            {pad(certs.length)} Certificates
          </p>
        </div>

       
        <ul className="mt-6 grid gap-5 md:grid-cols-2" aria-label="Certificates">
          {certs.map((c) => (
            <li key={c.title} className="flex">
              <article className="group relative flex w-full flex-col rounded-3xl border border-white/10 bg-neutral-900/90 p-4 backdrop-blur">
                
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-neutral-800">
                  {c.logo ? (
                    <Image
                      src={c.logo}
                      alt={`${c.title} certificate`}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-700 to-neutral-900">
                      <Award className="size-10 text-white/30" aria-hidden="true" />
                    </div>
                  )}
                </div>

               
                <div className="px-2 pb-24 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">
                    {[c.issuer, c.date].filter(Boolean).join(" / ") || "Certificate"}
                  </p>
                  <h4 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white">
                    {c.title}
                  </h4>
                  {c.tags && c.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {c.tags.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/70"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                
                <div className="absolute bottom-0 left-0 flex h-16 w-[72%] items-center justify-between rounded-bl-3xl rounded-tr-3xl bg-neutral-950 pl-6 pr-5">
                  <span className="font-mono text-sm text-white/80">Verified</span>
                  {c. certificateUrl && (
                    <a
                      href={c. certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${c.title}`}
                      className="text-white/70 transition hover:text-white"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        
        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-neutral-900/90 px-5 py-4 backdrop-blur">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <GraduationCap className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">
              Continuous Professional Development
            </p>
            <p className="text-xs text-white/50">
              Currently enrolled in Advanced Distributed Systems (MIT OpenCourseWare)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}