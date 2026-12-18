"use client";

import { useEffect, useState } from "react";


const MESSAGES = [
  "Greetings",
  "You found me!",
  "I'm Arnold, a full-stack developer from Nairobi.",
  "Swipe to ask me anything.",
];

const TYPE_SPEED_MS = 45; 
const HIDE_AFTER_MS = 1000; 

export default function MenuButton() {
  const [clicks, setClicks] = useState(0);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  const message = clicks > 0 ? MESSAGES[(clicks - 1) % MESSAGES.length] : null;

 
  useEffect(() => {
    if (!message) return;

    const chars = Array.from(message); 
    let i = 0;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    setTyped("");
    setDone(false);

    const typeTimer = setInterval(() => {
      i++;
      setTyped(chars.slice(0, i).join(""));
      if (i >= chars.length) {
        clearInterval(typeTimer);
        setDone(true);
        hideTimer = setTimeout(() => setVisible(false), HIDE_AFTER_MS);
      }
    }, TYPE_SPEED_MS);

    return () => {
      clearInterval(typeTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [clicks, message]);

  return (
    <div className="fixed right-6 top-6 z-40">
      <button
        type="button"
        aria-label="Say hello"
        onClick={() => {
          setClicks((c) => c + 1);
          setVisible(true);
        }}
        className="flex h-12 w-12 items-center justify-center gap-1 rounded-xl border border-white/10 bg-neutral-900 transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <span className="h-2 w-2 rounded-sm bg-white" />
        <span className="h-2 w-2 rounded-sm bg-white" />
      </button>

      {visible && message && (
        <div
          aria-live="polite"
          className="absolute right-0 mt-2 w-64 rounded-xl border border-white/10 bg-neutral-900 px-4 py-3 shadow-xl"
        >
          <p className="text-sm text-white/90">
            {typed}
            {!done && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-[#22c55e]"
              />
            )}
          </p>
        </div>
      )}
    </div>
  );
}