"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const PHOTO = "/me.jpg";
const NAME = "Arnold Amani";
const ROLE = "Full-stack developer";

const BIO = [
  "I turn ideas into web products people love to use.",
  "I enjoy the craft behind that work: clear interfaces, thoughtful interactions, and the small details that make a product feel right.",
];

const MAX_ANGLE = 35; 
const STIFFNESS = 14; 
const DAMPING = 0.9; 

function Lanyard() {
  const anchorRef = useRef<HTMLDivElement>(null); 
  const swingRef = useRef<HTMLDivElement>(null); 
  const state = useRef({ angle: 0, vel: 0, dragging: false, lastAngle: 0, lastT: 0 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    let raf = 0;
    let last = performance.now();

    if (!reduce) s.vel = 45; 

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (!s.dragging) {
        const acc = -STIFFNESS * s.angle;
        s.vel += acc * dt;
        s.vel *= Math.pow(DAMPING, dt * 10);
        s.angle += s.vel * dt * 6;
      }
      if (swingRef.current) {
        swingRef.current.style.transform = `rotate(${s.angle}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    
    const nudge = setInterval(() => {
      if (!reduce && !s.dragging && Math.abs(s.angle) < 1.5) s.vel += 18;
    }, 6000);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(nudge);
    };
  }, []);

  const angleFromPointer = (e: React.PointerEvent) => {
    const r = anchorRef.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = Math.max(40, e.clientY - r.top);
    const deg = (Math.atan2(-dx, dy) * 180) / Math.PI;
    return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, deg));
  };

  const onDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true;
    s.lastAngle = s.angle;
    s.lastT = performance.now();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const next = angleFromPointer(e);
    const now = performance.now();
    const dt = Math.max(1, now - s.lastT) / 1000;
    s.vel = ((next - s.lastAngle) / dt) / 6;
    s.lastAngle = next;
    s.lastT = now;
    s.angle = next;
  };

  const onUp = () => {
    state.current.dragging = false;
  };

  return (
    <div ref={anchorRef} className="relative mx-auto h-130 w-60 select-none">
      <div
        ref={swingRef}
        className="absolute left-1/2 top-0 -ml-26 w-52 origin-top will-change-transform"
      >
        
        <div className="relative mx-auto -mt-40 flex h-80 w-4 items-center justify-center overflow-hidden border-x border-white/10 bg-neutral-900">
          <span className="rotate-180 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.35em] text-white/60 [writing-mode:vertical-rl]">
            {`${NAME} · ${NAME} · ${NAME}`}
          </span>
        </div>

        
        <div className="relative z-10 mx-auto -mt-1 h-5 w-5 rounded-full border-[3px] border-neutral-700 bg-neutral-950" />
        <div className="mx-auto -mt-1 h-3 w-1.5 rounded-b bg-neutral-700" />

       
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="relative -mt-1 cursor-grab touch-none rounded-2xl border border-white/15 bg-linear-to-b from-neutral-800 to-neutral-950 p-3 shadow-2xl shadow-black/70 active:cursor-grabbing"
        >
          
          <span className="absolute left-1/2 top-2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/10" />

          <div className="mt-3 flex items-center justify-between px-1">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-white/80" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 2l8.5 5v10L12 22l-8.5-5V7z" />
              <path d="M8.5 16l3.5-8 3.5 8M9.8 13h4.4" />
            </svg>
            <span className="font-mono text-[11px] text-white/80">arnold.dev</span>
          </div>

          <div className="relative mt-3 aspect-4/5 overflow-hidden rounded-xl bg-neutral-800">
            <Image
              src={PHOTO}
              alt={`Portrait of ${NAME}`}
              fill
              sizes="208px"
              draggable={false}
              className="pointer-events-none object-cover grayscale"
            />
          </div>

          <div className="px-1 pb-1 pt-3">
            <p className="text-sm font-semibold text-white">{NAME}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">
              {ROLE}
            </p>
          </div>

         
          <span className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-br from-white/10 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default function Bio() {
  return (
    <section
      id="bio"
      className="relative z-10 flex min-h-screen items-center overflow-hidden px-6 py-16 md:pl-64 md:pr-12"
    >
      <div className="max-w-xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
          More about me
        </p>

        <h2 className="mt-5 font-mono text-5xl leading-[1.1] text-white md:text-6xl">
          I&apos;m Arnold,
          <br />a <span className="font-bold text-violet-300">builder</span>
        </h2>

        <div className="mt-8 max-w-md space-y-4 text-base leading-relaxed text-white/80">
          {BIO.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

   
      <div className="absolute right-12 top-0 hidden w-72 md:block lg:right-24">
        <Lanyard />
      </div>

   
      <div className="absolute inset-x-0 bottom-0 flex justify-center md:hidden" aria-hidden="true" />
    </section>
  );
}