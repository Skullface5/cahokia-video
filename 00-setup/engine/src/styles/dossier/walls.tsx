// PhotoWall: a grid of pinned photos on the desk. Each cell can swap its image on a
// schedule (montage). One primitive covers mosaic (many small cells), split panels
// (1x2 / 2x1), and full-frame rapid montage (1x1 with many swaps).
import React from "react";
import { Img, Easing, interpolate, spring, staticFile } from "remotion";
import { T } from "./tokens";
import { clamp, useSec } from "./kit";

export type Swap = [number, string];                 // [absolute seconds, src]
export type Cell = { src: string; swaps?: Swap[] };
export type Wall = {
  t: number; x: number; y: number;                   // appear time + top-left in world px
  cell: number; gap: number; cols: number; rows: number;
  rot?: number; cells: Cell[];
};

const PinDot: React.FC<{ size: number }> = ({ size }) => (
  <div style={{
    position: "absolute", left: size / 2 - size * 0.022, top: size * 0.012,
    width: size * 0.044, height: size * 0.044, borderRadius: "50%",
    background: `radial-gradient(circle at 35% 35%, #e0605a, ${T.color.red} 55%, #5a0f12)`,
    boxShadow: "1px 2px 4px rgba(0,0,0,0.6)",
  }} />
);

const CellView: React.FC<{ c: Cell; x: number; y: number; size: number; t0: number }> = ({ c, x, y, size, t0 }) => {
  const { f, s, fr, fps } = useSec();
  if (f < fr(t0)) return null;
  const pinIn = spring({ frame: f - fr(t0), fps, config: T.motion.printIn });

  // resolve current + previous src and when it changed
  let src = c.src, prev = c.src, changedAt = -99;
  if (c.swaps) for (const [tt, ss] of c.swaps) if (s >= tt) { prev = src; src = ss; changedAt = tt; }
  const dt = s - changedAt;
  const animating = dt >= 0 && dt < 0.26 && prev !== src;
  const np = animating ? Easing.out(Easing.cubic)(dt / 0.26) : 1;

  const b = size * 0.035;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: size, height: size,
      transform: `translateY(${(1 - pinIn) * -70}px) rotate(${(1 - pinIn) * -5}deg)`,
      opacity: Math.min(1, pinIn * 2), padding: b, boxSizing: "border-box",
      background: T.color.paperEdge, boxShadow: "0 12px 28px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.45)",
      overflow: "hidden",
    }}>
      <Img src={staticFile("paper.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.5, mixBlendMode: "multiply" }} />
      <Img src={staticFile(animating ? prev : src)} style={{ position: "absolute", inset: b, width: size - 2 * b, height: size - 2 * b, objectFit: "cover", filter: "sepia(0.16) contrast(1.06) saturate(0.9) brightness(1.03)" }} />
      {animating ? (
        <Img src={staticFile(src)} style={{
          position: "absolute", left: b, top: b, width: size - 2 * b, height: size - 2 * b, objectFit: "cover",
          filter: "sepia(0.16) contrast(1.06) saturate(0.9) brightness(1.03)", transform: `translateY(${(1 - np) * (size - 2 * b)}px)`,
          boxShadow: "0 -10px 24px rgba(0,0,0,0.6)",
        }} />
      ) : null}
      <div style={{ position: "absolute", inset: b, boxShadow: "inset 0 0 26px rgba(60,40,20,0.45)", pointerEvents: "none" }} />
      <PinDot size={size} />
    </div>
  );
};

export const PhotoWall: React.FC<{ w: Wall }> = ({ w }) => {
  const { s } = useSec();
  if (s < w.t - 0.02) return null;
  const W = w.cols * w.cell + (w.cols - 1) * w.gap;
  const H = w.rows * w.cell + (w.rows - 1) * w.gap;
  return (
    <div style={{ position: "absolute", left: w.x, top: w.y, width: W, height: H, transform: `rotate(${w.rot ?? 0}deg)` }}>
      {w.cells.map((c, i) => (
        <CellView key={i} c={c} x={(i % w.cols) * (w.cell + w.gap)} y={Math.floor(i / w.cols) * (w.cell + w.gap)} size={w.cell} t0={w.t + 0.04 + i * 0.03} />
      ))}
    </div>
  );
};

/** camera keys helper: drift across a wall, then dive into one cell */
export const wallDive = (w: Wall, tStart: number, dur: number, cellIndex: number) => {
  const cx = w.x + (w.cols * w.cell + (w.cols - 1) * w.gap) / 2;
  const cy = w.y + (w.rows * w.cell + (w.rows - 1) * w.gap) / 2;
  const col = cellIndex % w.cols, row = Math.floor(cellIndex / w.cols);
  const tx = w.x + col * (w.cell + w.gap) + w.cell / 2;
  const ty = w.y + row * (w.cell + w.gap) + w.cell / 2;
  return [
    { t: tStart, x: cx - 260, y: cy, z: 0.62 },
    { t: tStart + dur * 0.5, x: cx + 200, y: cy - 40, z: 0.7 },
    { t: tStart + dur * 0.82, x: tx, y: ty, z: 0.95 },
    { t: tStart + dur + 0.6, x: tx, y: ty, z: 1.05 },
  ];
};