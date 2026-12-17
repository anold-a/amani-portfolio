"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "web projects",
  "web apps",
  "full-stack apps",
  "dashboards",
  "online stores",
  "tools",
  "products",
];

export default function RotatingWord({
  words = WORDS,
  interval = 2500, 
  fade = 300, 
}: {
  words?: string[];
  interval?: number;
  fade?: number;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(
      () => {
        if (visible) {
          setVisible(false); // fade out
        } else {
          setIndex((i) => (i + 1) % words.length); // swap word
          setVisible(true); // fade in
        }
      },
      visible ? interval : fade
    );
    return () => clearTimeout(t);
  }, [visible, words.length, interval, fade]);

  return (
    <span
      className={`inline-block font-semibold text-white transition-all ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100 blur-0" : "-translate-y-1 opacity-0 blur-[2px]"
      }`}
      style={{ transitionDuration: `${fade}ms` }}
    >
      {words[index]}
    </span>
  );
}