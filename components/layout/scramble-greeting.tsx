"use client";

import { useEffect, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";
const DEFAULT_PHRASES = ["HELLO", "hello"];

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

export default function ScrambleGreeting({
  phrases = DEFAULT_PHRASES,
  hold = 2000, 
  className = "",
}: {
  phrases?: string[];
  hold?: number;
  className?: string;
}) {
  const [text, setText] = useState(phrases[0]);
  const phraseKey = phrases.join("|"); 

  useEffect(() => {
    const list = phraseKey.split("|");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let i = 0;
      const id = setInterval(() => {
        i = (i + 1) % list.length;
        setText(list[i]);
      }, hold);
      return () => clearInterval(id);
    }

    let index = 0;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const scramble = (from: string, to: string) => {
      const length = Math.max(from.length, to.length);
      const queue = Array.from({ length }, (_, i) => {
        const start = Math.floor(Math.random() * 12);
        const end = start + 10 + Math.floor(Math.random() * 14);
        return { from: from[i] ?? "", to: to[i] ?? "", start, end, glyph: "" };
      });

      let frame = 0;
      let last = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        if (now - last > 35) {
          last = now;
          let out = "";
          let done = 0;

          for (const q of queue) {
            if (frame >= q.end) {
              done++;
              out += q.to;
            } else if (frame >= q.start) {
              if (!q.glyph || Math.random() < 0.3) q.glyph = randomGlyph();
              out += q.glyph;
            } else {
              out += q.from;
            }
          }

          setText(out);
          frame++;

          if (done === queue.length) {
            timer = setTimeout(next, hold);
            return;
          }
        }
        raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
    };

    const next = () => {
      const from = list[index];
      index = (index + 1) % list.length;
      scramble(from, list[index]);
    };

    timer = setTimeout(next, hold);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [phraseKey, hold]);

  return (
    <span className={`inline-block font-mono tracking-widest ${className}`}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}