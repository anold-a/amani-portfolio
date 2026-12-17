"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Minus, Pause, Play, Plus, SkipBack, SkipForward } from "lucide-react";

type Track = { title: string; artist: string; cover?: string; src?: string };

// put your own files in /public/music
const tracks: Track[] = [
  {
    title: "Birds of a feather",
    artist: "Billie Eilish",
    cover: "/music/cover.jpg",
    src: "/music/birds-of-a-feather.mp3",
  },
];

const BAR_HEIGHTS = [6, 10, 7, 12];

function Bars({ playing }: { playing: boolean }) {
  return (
    <span aria-hidden="true" className="flex h-3 items-end gap-0.5">
      {BAR_HEIGHTS.map((h, i) => (
        <span
          key={i}
          style={{
            height: h,
            animationDelay: `${i * 120}ms`,
          }}
          className={`w-0.5 rounded-full bg-white/80 ${playing ? "animate-pulse" : ""}`}
        />
      ))}
    </span>
  );
}

export default function MusicPlayer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = tracks[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing, index]);

  const go = (step: number) => {
    setIndex((i) => (i + step + tracks.length) % tracks.length);
    setProgress(0);
  };

  return (
    <div className="fixed bottom-4 left-4 z-20 hidden md:block">
      <div className="relative flex items-center">
        {/* album cover (click to expand when minimized) */}
        <button
          type="button"
          aria-label={minimized ? "Expand player" : "Album cover"}
          onClick={() => minimized && setMinimized(false)}
          className="relative z-10 h-15 w-15 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-neutral-800"
        >
          {track.cover ? (
            <Image src={track.cover} alt="" fill sizes="60px" className="object-cover" />
          ) : (
            <span className="block h-full w-full bg-linear-to-br from-neutral-600 to-neutral-900" />
          )}
        </button>

        {minimized ? (
          /* minimized: small pill with just the bars */
          <div className="relative -ml-3 flex h-9 items-center rounded-r-xl border border-white/10 bg-neutral-900/90 pl-6 pr-5 backdrop-blur">
            <Bars playing={playing} />
          </div>
        ) : (
          /* expanded: full player */
          <div className="relative -ml-3 flex h-13 w-75 items-center gap-3 overflow-hidden rounded-r-xl border border-white/10 bg-neutral-900/90 pl-6 pr-3 backdrop-blur">
            <Bars playing={playing} />

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold uppercase text-white">{track.title}</p>
              <p className="truncate text-[10px] uppercase text-white/50">{track.artist}</p>
            </div>

            <div className="flex items-center gap-3 text-white">
              <button type="button" aria-label="Previous track" onClick={() => go(-1)}>
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button type="button" aria-label="Next track" onClick={() => go(1)}>
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-white/15" />
            <span
              className="absolute bottom-0 left-0 h-0.5 bg-white/80"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        
        <button
          type="button"
          aria-label={minimized ? "Expand player" : "Minimize player"}
          onClick={() => setMinimized((m) => !m)}
          className={`absolute -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-neutral-900 text-white transition-colors hover:bg-neutral-700 ${
            minimized ? "top-1" : "-top-2"
          }`}
        >
          {minimized ? <Plus className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
        </button>

       
        {track.src && (
          <audio
            key={track.src}
            ref={audioRef}
            src={track.src}
            onTimeUpdate={(e) => {
              const a = e.currentTarget;
              if (a.duration) setProgress((a.currentTime / a.duration) * 100);
            }}
            onEnded={() => go(1)}
          />
        )}
      </div>
    </div>
  );
}