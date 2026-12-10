import React from "react";
import { AbsoluteFill } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { BurnFlash, FilmLayer, Gate, TypeLabel, WPrint, WorldCam, WorldDesk, useSec } from "../../styles/dossier/kit";
import { PhotoWall, Wall } from "../../styles/dossier/walls";

export type Tape = { text: string; t: number; x: number; y: number; size: number; color?: string | null };
export type Print = { src: string; aspect: number; w: number; t: number; r: number; pos: [number, number] };
export type Chap = {
  _id: string; start: number; end: number; world: [number, number];
  cam: { t: number; x: number; y: number; z: number }[];
  walls?: Wall[]; prints?: Print[]; tapes?: Tape[]; flashes?: number[];
};

export const ChapterView: React.FC<{ ch: Chap }> = ({ ch }) => {
  useSec();
  return (
    <AbsoluteFill style={{ background: T.color.desk }}>
      <Gate>
        <WorldCam keys={ch.cam as never}>
          <div style={{ filter: "brightness(1.30) saturate(1.04)" }}>
            <WorldDesk w={ch.world[0]} h={ch.world[1]} />
          </div>
          {(ch.walls ?? []).map((w, i) => <PhotoWall key={"w" + i} w={w} />)}
          {(ch.prints ?? []).map((p, i) => (
            <WPrint key={"p" + i} src={p.src} aspect={p.aspect} w={p.w}
              keys={[{ t: 0, x: p.pos[0], y: p.pos[1], s: 1, r: p.r }]} t0={p.t} />
          ))}
          {(ch.tapes ?? []).map((tp, i) => (
            <TypeLabel key={"t" + i} text={tp.text} t={tp.t} cps={30} size={tp.size} bar={false}
              style={{ left: tp.x, top: tp.y, transform: "translateX(-50%) rotate(-0.6deg)",
                background: tp.color === "red" ? T.color.red : T.color.paper,
                color: tp.color === "red" ? "#f6eee0" : T.color.ink,
                border: "1px solid rgba(0,0,0,0.28)", padding: "10px 22px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.62)" }} />
          ))}
        </WorldCam>
      </Gate>
      {(ch.flashes ?? []).map((t, i) => <BurnFlash key={"f" + i} t={t} dur={0.3} />)}
      <FilmLayer vignette={0.82} />
    </AbsoluteFill>
  );
};
