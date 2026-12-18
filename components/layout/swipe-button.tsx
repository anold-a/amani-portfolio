"use client"

import { ArrowRight } from "lucide-react";

import { useRef, useState } from "react";
import { usePanel } from "../panels/panel-context";



const SWIPE_LABEL = "Swipe to ask";
export default function SwipeButton() {
const { open } = usePanel();
  const trackRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const maxX = () => (trackRef.current?.clientWidth ?? 288) - 48 - 8;

  const finish = () => {
    setDragging(false);
    if (x >= maxX() * 0.8) {
      setX(maxX());
     open("ask")
      setTimeout(() => setX(0), 400);
    } else {
      setX(0);
    }
  };

  return (
    <div
      ref={trackRef}
      className="relative mt-8 flex h-14 w-72 items-center justify-center rounded-full border border-white/15 bg-white/4 text-sm font-medium text-white/90"
    >
      <button
        type="button"
        aria-label={SWIPE_LABEL}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          startX.current = e.clientX - x;
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          setX(Math.min(Math.max(e.clientX - startX.current, 0), maxX()));
        }}
        onPointerUp={finish}
        onPointerCancel={() => {
          setDragging(false);
          setX(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open("ask");
            setX(0);
          }
        }}
        style={{ transform: `translateX(${x}px)` }}
        className={`absolute left-1 top-1 flex h-12 w-12 touch-none items-center justify-center rounded-full bg-white text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
          dragging ? "" : "transition-transform duration-300"
        }`}
      >
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>
      {SWIPE_LABEL}
    </div>
  );
}