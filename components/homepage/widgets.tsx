import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { siDiscord, siGithub, siInstagram, SimpleIcon, siX } from "simple-icons";
const LOCATION = "Nyeri, Kenya";
const TIME_ZONE = "Africa/Nairobi";


type Social = { label: string; href: string; icon?: SimpleIcon; text?: string; bg: string; fg: string };
const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/anold-a", icon: siGithub, bg: "#ffffff", fg: "#000000" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amani-arnold/", text: "in", bg: "#0a66c2", fg: "#ffffff" },
  { label: "X", href: "#", icon: siX, bg: "#000000", fg: "#ffffff" },
  { label: "Instagram", href: "#", icon: siInstagram, bg: "#e4405f", fg: "#ffffff" },
  { label: "Discord", href: "#", icon: siDiscord, bg: "#5865f2", fg: "#ffffff" },
];


export default function Widgets() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString("en-GB", { timeZone: TIME_ZONE, hour12: false })
    : "--:--:--";
  const date = now
    ? now.toLocaleDateString("en-US", { timeZone: TIME_ZONE, month: "short", day: "numeric" })
    : "";
  const weekday = now
    ? now.toLocaleDateString("en-US", { timeZone: TIME_ZONE, weekday: "long" })
    : "";

  return (
    <div className="fixed bottom-4 right-6 z-20 hidden flex-col items-end gap-3 md:flex">
      <ul className="flex items-center gap-1.5">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              style={{ backgroundColor: s.bg, color: s.fg }}
              className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold ring-1 ring-white/15 transition-transform hover:scale-110"
            >
              {s.icon ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                  <path d={s.icon.path} />
                </svg>
              ) : (
                s.text
              )}
            </a>
          </li>
        ))}
      </ul>

      <p className="flex items-center gap-1.5 text-xs text-white/70">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        Somewhere in {LOCATION}
      </p>

      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-neutral-900/90 p-2.5 backdrop-blur">
<span
  aria-hidden="true"
  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10"
>
  <span
    className="h-6 w-7 "
    style={{
      background:
        "linear-gradient(to bottom, #000 0 28%, #fff 28% 34%, #b00 34% 66%, #fff 66% 72%, #060 72%)",
    }}
  />
</span>
        <div>
          <p className="flex items-center gap-2 text-xs text-white">
            {date}
            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5">
              {weekday}
            </span>
          </p>
          <p className="mt-1.5 flex items-center gap-1 font-mono text-sm tabular-nums text-white">
            {time.split("").map((ch, i) =>
              ch === ":" ? (
                <span key={i}>:</span>
              ) : (
                <span key={i} className="rounded bg-white/10 px-1.5 py-0.5">
                  {ch}
                </span>
              ),
            )}
          </p>
        </div>
      </div>
    </div>
  );
}