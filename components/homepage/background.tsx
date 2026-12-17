"use client";

import { useEffect, useRef } from "react";

const SRC = "/me.jpg"; // put your photo in /public
const CELL_W = 6;
const CELL_H = 10;
const FONT_PX = 10;
const SPOT = 280; // hover reveal radius in px
const NOISE_ALPHA = 0.06; // idle field of 0s and 1s (hides the face)
const FACE_IDLE_ALPHA = 0; // 0 = face only on hover. Try 0.5 to debug
const INVERT = false; // true if your background is bright and your face is dark
const BINARY_ONLY = false; // true = only " ", "1", "0" (less detail)
const FOCUS_Y = 0.25; // crop anchor: 0 = keep top of photo, 0.5 = middle, 1 = bottom

// light -> dense. Dark photo areas get sparse glyphs, bright areas get dense ones
const RAMP = BINARY_ONLY ? " .1l0" : " .:;i1rl70O8#";

type Grid = { cols: number; rows: number; lum: Float32Array };

function buildGrid(img: HTMLImageElement, w: number, h: number): Grid {
  const cols = Math.ceil(w / CELL_W);
  const rows = Math.ceil(h / CELL_H);
  const c = document.createElement("canvas");
  c.width = cols;
  c.height = rows;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = INVERT ? "#fff" : "#000";
  ctx.fillRect(0, 0, cols, rows);

  // cover-fit: scale the photo until it fills the whole screen, crop the overflow
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) * FOCUS_Y;
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);

  const { data } = ctx.getImageData(0, 0, cols, rows);
  const raw = new Float32Array(cols * rows);
  for (let i = 0; i < raw.length; i++) {
    const l =
      (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
    raw[i] = INVERT ? 1 - l : l;
  }

  // contrast stretch
  const sorted = Float32Array.from(raw).sort();
  const lo = sorted[Math.floor(sorted.length * 0.05)];
  const hi = sorted[Math.floor(sorted.length * 0.98)];
  const lum = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    lum[i] = Math.min(1, Math.max(0, (raw[i] - lo) / (hi - lo || 1)));
  }
  return { cols, rows, lum };
}

// stable 0/1 per cell
const bit = (x: number, y: number) =>
  (Math.imul(x * 374761393 + y * 668265263, 1274126177) >>> 16) & 1;

function setup(canvas: HTMLCanvasElement, w: number, h: number) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);
  ctx.font = `${FONT_PX}px ui-monospace, monospace`;
  ctx.textBaseline = "top";
  ctx.fillStyle = "#fff";
  return ctx;
}

function drawNoise(canvas: HTMLCanvasElement, grid: Grid, w: number, h: number) {
  const ctx = setup(canvas, w, h);
  ctx.globalAlpha = NOISE_ALPHA;
  for (let y = 0; y < grid.rows; y++) {
    for (let x = 0; x < grid.cols; x++) {
      ctx.fillText(bit(x, y) ? "1" : "0", x * CELL_W, y * CELL_H);
    }
  }
}

function drawFace(
  canvas: HTMLCanvasElement,
  grid: Grid,
  w: number,
  h: number,
  alpha: number,
  color = "#22c55e" 
) {
  const ctx = setup(canvas, w, h);
  ctx.fillStyle = color; 
  ctx.globalAlpha = alpha;
  for (let y = 0; y < grid.rows; y++) {
    for (let x = 0; x < grid.cols; x++) {
      const l = grid.lum[y * grid.cols + x];
      const idx = Math.min(RAMP.length - 1, Math.floor(l * RAMP.length));
      const ch = RAMP[idx];
      if (ch === " ") continue;
      ctx.fillText(ch, x * CELL_W, y * CELL_H);
    }
  }
}

export default function Background() {
  const wrap = useRef<HTMLDivElement>(null);
  const noise = useRef<HTMLCanvasElement>(null);
  const idleFace = useRef<HTMLCanvasElement>(null);
  const hoverFace = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const img = new Image();
    img.src = SRC;
    let loaded = false;

    const render = () => {
      if (!loaded) return;
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) {
        console.warn("Rain: container has no size, parent needs `relative` and a height");
        return;
      }
      const grid = buildGrid(img, width, height);
      drawNoise(noise.current!, grid, width, height);
      drawFace(idleFace.current!, grid, width, height, FACE_IDLE_ALPHA);
      drawFace(hoverFace.current!, grid, width, height, 0.25);
    };

    img.onload = () => {
      loaded = true;
      render();
    };
    img.onerror = () => console.error(`Rain: could not load ${SRC}`);

    const ro = new ResizeObserver(render);
    ro.observe(el);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    const leave = () => {
      el.style.setProperty("--x", "-9999px");
      el.style.setProperty("--y", "-9999px");
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);

    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  const mask = `radial-gradient(circle ${SPOT}px at var(--x, -9999px) var(--y, -9999px), black 0%, black 30%, transparent 100%)`;

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      <canvas ref={noise} className="absolute inset-0" />
      <canvas ref={idleFace} className="absolute inset-0" />
      <canvas
        ref={hoverFace}
        className="absolute inset-0"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      />
    </div>
  );
}