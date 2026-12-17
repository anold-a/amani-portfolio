import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";


const SWIPE_HREF = "/contact";
const SWIPE_LABEL = "Swipe to say hi";
export default function SwipeButton() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const maxX = () => (trackRef.current?.clientWidth ?? 288) - 48 - 8;

  const finish = () => {
    setDragging(false);
    if (x >= maxX() * 0.8) {
      setX(maxX());
      router.push(SWIPE_HREF);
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
            router.push(SWIPE_HREF);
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