import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame } from "remotion";
import type { CommercialData } from "../src/lib/commercial";
import { F } from "./fonts";
import { CITIES, STATES } from "./map";
import { C, FPS } from "./types";

/**
 * The life-story scenes: São Paulo at 15, the move south, the QA years and the
 * AI work they led to. Each one reacts to `cues` — the frame where every
 * sentence of the beat starts — so pictures land on the words.
 */

export type SceneProps = {
  d: CommercialData;
  dur: number;
  voiceAt: number;
  cues: number[];
  cjk: boolean;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const pop = (frame: number, at: number, damping = 14, stiffness = 150) => spring({ frame: frame - at, fps: FPS, config: { damping, stiffness, mass: 0.8 } });
const ramp = (frame: number, a: number, b: number, easing: (n: number) => number = ease) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing });
const panel: React.CSSProperties = { background: "rgba(16,29,23,0.92)", border: "1px solid rgba(232,254,246,0.14)", borderRadius: 20, boxShadow: "0 40px 90px rgba(0,0,0,0.5)" };

function Ping({ size = 40 }: { size?: number }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      {[0, 1, 2].map((k) => {
        const r = ((frame + k * 20) % 60) / 60;
        return <div key={k} style={{ position: "absolute", inset: -size * r, borderRadius: "50%", border: `2px solid ${C.leaf}`, opacity: 1 - r }} />;
      })}
      <div style={{ position: "absolute", inset: size * 0.2, borderRadius: "50%", background: C.leaf, boxShadow: `0 0 20px ${C.leaf}` }} />
    </div>
  );
}

/** A night skyline drawn from a seed: three parallax rows of buildings with windows switching on. */
function Skyline({ on }: { on: number }) {
  const frame = useCurrentFrame();
  const rows = React.useMemo(
    () =>
      [0, 1, 2].map((r) => {
        let x = -120;
        const out: Array<{ x: number; w: number; h: number; wins: Array<{ x: number; y: number; at: number }> }> = [];
        for (let i = 0; x < 2150; i++) {
          const w = 70 + random(`w${r}${i}`) * 90;
          const h = 170 + (2 - r) * 120 + random(`h${r}${i}`) * 210;
          const wins = [];
          for (let wx = 14; wx < w - 16; wx += 20) {
            for (let wy = 18; wy < h - 20; wy += 26) if (random(`${r}-${i}-${wx}-${wy}`) > 0.66) wins.push({ x: wx, y: wy, at: random(`a${r}-${i}-${wx}-${wy}`) });
          }
          out.push({ x, w, h, wins });
          x += w + 6;
        }
        return out;
      }),
    [],
  );
  const fills = ["#12241b", "#0f1d16", "#0a1510"];
  return (
    <svg viewBox="0 0 1920 700" style={{ position: "absolute", left: 0, bottom: 0, width: 1920, height: 700 }}>
      {rows.map((row, r) => (
        <g key={r} transform={`translate(${-frame * (0.12 + r * 0.16)} ${(1 - on) * (120 + r * 90)})`}>
          {row.map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${700 - b.h})`}>
              <rect width={b.w} height={b.h} fill={fills[r]} stroke="rgba(168,217,101,0.10)" />
              {b.wins.map((w, k) => (
                <rect key={k} x={w.x} y={w.y} width={9} height={12} fill={k % 7 ? C.leaf : C.signal} opacity={(0.16 + r * 0.16) * interpolate(frame, [8 + w.at * 90, 14 + w.at * 90], [0, 1], clamp)} />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** São Paulo, 2013 — a kid and a terminal. */
export function Origin({ d, dur, voiceAt, cues }: SceneProps) {
  const frame = useCurrentFrame();
  const year = Math.round(interpolate(frame, [voiceAt, voiceAt + 24], [1998, 2013], { ...clamp, easing: Easing.out(Easing.exp) }));
  const yearIn = pop(frame, 2, 18);
  const pin = pop(frame, voiceAt + 4);
  const ageAt = cues[1] ?? voiceAt + 40;
  const age = pop(frame, ageAt, 11, 170);
  const code = ["$ whoami", "herrmann · 15", "$ git init first-client", "$ npm run build", "✓ shipped"];
  const step = Math.min(20, (dur - ageAt - 30) / code.length);
  return (
    <AbsoluteFill>
      <Skyline on={ramp(frame, 0, 34)} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent 45%, ${C.ink}cc 100%)` }} />
      <div style={{ position: "absolute", left: 120, top: 150, opacity: yearIn, transform: `translateY(${(1 - yearIn) * 60}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, opacity: pin, transform: `translateX(${(1 - pin) * -40}px)` }}>
          <Ping size={34} />
          <span style={{ fontFamily: F.mono, fontSize: 42, color: C.mist }}>São Paulo, SP</span>
        </div>
        <div style={{ marginTop: 24, fontFamily: F.display, fontWeight: 900, fontSize: 430, lineHeight: 0.85, letterSpacing: -8, color: C.mist, textShadow: `0 0 90px ${C.ink}` }}>{year}</div>
        <div style={{ marginTop: 34, display: "inline-block", padding: "12px 34px 16px", borderRadius: 18, background: C.leaf, color: C.ink, fontFamily: F.display, fontWeight: 900, fontSize: 104, lineHeight: 1, textTransform: "uppercase", transformOrigin: "0 50%", opacity: age, transform: `scale(${1.5 - 0.5 * age}) rotate(${(1 - age) * -6}deg)`, boxShadow: `0 0 ${70 * age}px ${C.leaf}66` }}>
          {d.copy.age}
        </div>
      </div>
      <div style={{ ...panel, position: "absolute", right: 120, top: 300, width: 700, overflow: "hidden", opacity: pop(frame, ageAt - 8, 18), transform: `perspective(1400px) rotateY(${-14 + frame * 0.05}deg) translateY(${(1 - pop(frame, ageAt - 8, 18)) * 80}px)` }}>
        <div style={{ display: "flex", gap: 10, padding: "18px 22px", borderBottom: "1px solid rgba(232,254,246,0.1)" }}>
          {[C.signal, C.leaf, C.mint].map((c) => (
            <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
          ))}
        </div>
        <div style={{ padding: "26px 34px 32px", fontFamily: F.mono, fontSize: 32, lineHeight: 1.75 }}>
          {code.map((l, i) => {
            const at = ageAt + i * step;
            const n = Math.floor(interpolate(frame, [at, at + step * 0.8], [0, l.length], clamp));
            const typing = frame >= at && (i === code.length - 1 || frame < at + step);
            return (
              <div key={l} style={{ minHeight: 56, color: l.startsWith("$") ? "rgba(232,254,246,0.85)" : C.leaf }}>
                {l.slice(0, n)}
                {typing && frame % 16 < 10 && <span style={{ color: C.leaf }}>▍</span>}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/** 2017 — the camera follows the road from São Paulo to Novo Hamburgo on a real map. */
export function Move({ d, dur, voiceAt }: SceneProps) {
  const frame = useCurrentFrame();
  const a = CITIES.saoPaulo;
  const b = CITIES.novoHamburgo;
  const go = ramp(frame, voiceAt + 6, Math.max(voiceAt + 60, dur - 46), inOut);
  // control point pushes the curve over the sea side
  const m = { x: (a.x + b.x) / 2 + 130, y: (a.y + b.y) / 2 + 30 };
  const q = (t: number) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * m.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * m.y + t * t * b.y });
  const p = q(go);
  const width = interpolate(go, [0, 0.5, 1], [560, 1150, 620]);
  const height = (width * 9) / 16;
  // the subject sits right of center; the text lives on the left
  const vx = p.x - width * 0.66;
  const vy = p.y - height * 0.5;
  const u = width / 1920; // map units per screen pixel, keeps strokes and labels a constant size
  const road = Array.from({ length: 61 }, (_, i) => q((i / 60) * go))
    .map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const city = (name: string, c: { x: number; y: number }, on: number) => (
    <g transform={`translate(${c.x} ${c.y}) scale(${u})`} opacity={on}>
      {[0, 1].map((k) => {
        const r = ((frame + k * 30) % 60) / 60;
        return <circle key={k} r={14 + 46 * r} fill="none" stroke={C.leaf} strokeWidth={3} opacity={1 - r} />;
      })}
      <circle r={14} fill={C.leaf} />
      <text x={34} y={-22} fontFamily={F.display} fontWeight={900} fontSize={60} fill={C.mist} stroke={C.ink} strokeWidth={10} paintOrder="stroke">{name}</text>
    </g>
  );
  const year = pop(frame, 3, 12);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(1200px 900px at 70% 50%, #0d2a1d, #07100C)" }}>
      <svg viewBox={`${vx} ${vy} ${width} ${height}`} style={{ width: 1920, height: 1080 }}>
        {Object.entries(STATES).map(([id, path]) => {
          const lit = id === "SP" ? 1 - go : id === "RS" ? go : 0;
          return (
            <g key={id}>
              <path d={path} fill={C.moss} stroke="rgba(168,217,101,0.45)" strokeWidth={2 * u} strokeLinejoin="round" />
              {lit > 0 && <path d={path} fill={C.forest} stroke={C.leaf} strokeWidth={4 * u} opacity={lit} strokeLinejoin="round" />}
            </g>
          );
        })}
        <path d={`M${a.x} ${a.y}Q${m.x} ${m.y} ${b.x} ${b.y}`} fill="none" stroke="rgba(232,254,246,0.25)" strokeWidth={4 * u} strokeDasharray={`${4 * u} ${14 * u}`} />
        <polyline points={road} fill="none" stroke={C.leaf} strokeWidth={9 * u} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 ${12 * u}px ${C.leaf})` }} />
        {city("São Paulo", a, pop(frame, 4))}
        {city("Novo Hamburgo", b, ramp(frame, voiceAt + 40, voiceAt + 56))}
        <circle cx={p.x} cy={p.y} r={18 * u} fill="#fff" style={{ filter: `drop-shadow(0 0 ${20 * u}px ${C.leaf})` }} />
      </svg>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${C.ink} 12%, ${C.ink}cc 32%, transparent 58%)` }} />
      <div style={{ position: "absolute", left: 120, top: 300 }}>
        <div style={{ fontFamily: F.display, fontWeight: 900, fontSize: 340, lineHeight: 0.85, letterSpacing: -6, color: C.leaf, opacity: year, transform: `translateX(${(1 - year) * -120}px)`, textShadow: `0 0 80px ${C.leaf}44` }}>2017</div>
        <div style={{ marginTop: 40, fontFamily: F.mono, fontSize: 44, color: C.mist, opacity: ramp(frame, voiceAt + 8, voiceAt + 22) }}>SP → RS</div>
        <div style={{ marginTop: 12, fontFamily: F.mono, fontSize: 34, color: C.mint, opacity: ramp(frame, voiceAt + 14, voiceAt + 28), fontVariantNumeric: "tabular-nums" }}>
          ≈ {Math.round(go * 815)} km <span style={{ opacity: 0.75 }}>{d.copy.distance}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/** The QA years as a git graph: day job on a branch, his own code always on main. */
export function Quality({ d, voiceAt, cues }: SceneProps) {
  const frame = useCurrentFrame();
  const c1 = cues[1] ?? voiceAt + 90;
  const c2 = cues[2] ?? voiceAt + 200;
  // INSS on the first sentence, both QA jobs on the second, the parallel line on the third
  const at = [voiceAt + 10, c1 + Math.round((c2 - c1) * 0.28), c1 + Math.round((c2 - c1) * 0.52)];
  const xs = [330, 860, 1390];
  const top = 330;
  const low = 510;
  const path = `M120 ${top}C210 ${top} 210 ${low} 300 ${low}L1500 ${low}C1620 ${low} 1620 ${top} 1740 ${top}`;
  const branch = interpolate(frame, [voiceAt - 10, at[0]! + 6, at[1]! + 4, at[2]! + 4, c2, c2 + 26], [0, 0.17, 0.46, 0.74, 0.8, 1], clamp);
  const main = ramp(frame, 0, Math.max(60, c2 + 20), Easing.linear);
  const lit = ramp(frame, c2, c2 + 12);
  const merged = pop(frame, c2 + 24, 11);
  const c3 = cues[3] ?? c2 + 80;
  const remote = pop(frame, c3 + 6, 12);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <line x1={0} y1={top} x2={1920 * main} y2={top} stroke={C.leaf} strokeWidth={6 + lit * 5} style={{ filter: `drop-shadow(0 0 ${8 + lit * 18}px ${C.leaf})` }} />
        {Array.from({ length: 15 }, (_, i) => 70 + i * 127).map((x, i) => {
          const s = pop(frame, (x / 1920) * Math.max(60, c2 + 20), 10, 220);
          return <circle key={i} cx={x} cy={top} r={11 * s * (1 + lit * 0.35)} fill={C.ink} stroke={C.leaf} strokeWidth={5} />;
        })}
        <path d={path} fill="none" stroke={C.signal} strokeWidth={8} strokeLinecap="round" pathLength={1000} strokeDasharray={`${1000 * branch} 2000`} style={{ filter: `drop-shadow(0 0 10px ${C.signal}88)` }} />
        {xs.map((x, i) => {
          const s = pop(frame, at[i]!, 9, 200);
          return (
            <g key={x}>
              <line x1={x + 40} y1={low} x2={x + 40} y2={low + 70 * s} stroke={C.signal} strokeWidth={3} strokeDasharray="4 8" />
              <circle cx={x + 40} cy={low} r={24 * s} fill={C.ink} stroke={C.signal} strokeWidth={8} />
              <path d={`M${x + 30} ${low}l8 8 14 -16`} fill="none" stroke={C.signal} strokeWidth={5} strokeLinecap="round" opacity={ramp(frame, at[i]! + 8, at[i]! + 14)} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 120, top: 215, display: "flex", alignItems: "center", gap: 18, fontFamily: F.mono, fontSize: 34 + lit * 6, color: C.leaf, opacity: ramp(frame, 8, 24) * (0.6 + 0.4 * lit) }}>
        <span style={{ padding: "4px 18px", borderRadius: 10, background: `${C.leaf}22`, border: `1px solid ${C.leaf}` }}>main</span>
        {d.copy.parallel}
      </div>
      {d.copy.jobs.map((j, i) => {
        const s = pop(frame, at[i]! + 3);
        const now = frame >= at[i]! && (i === 2 ? frame < c2 : frame < at[i + 1]!);
        return (
          <div key={j.name} style={{ ...panel, position: "absolute", left: xs[i]! - 210 + 40 * i, top: 590, width: 490, height: 262, boxSizing: "border-box", padding: "34px 36px", borderColor: now ? C.signal : "rgba(232,254,246,0.14)", opacity: s * (now || frame >= c2 ? 1 : 0.7), transform: `translateY(${(1 - s) * 90}px) scale(${now ? 1 : 0.97})` }}>
            <div style={{ fontFamily: F.mono, fontSize: 25, color: C.mint }}>{j.place}</div>
            <div style={{ marginTop: 16, fontFamily: F.display, fontWeight: 900, fontSize: j.name.length > 13 ? 58 : 78, lineHeight: "80px", whiteSpace: "nowrap", color: C.mist }}>{j.name}</div>
            <div style={{ marginTop: 18, fontFamily: F.sans, fontWeight: 600, fontSize: 33, color: C.signal }}>{j.role}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", right: 80, top: 195, padding: "14px 30px", borderRadius: 999, background: C.leaf, color: C.ink, fontFamily: F.mono, fontWeight: 700, fontSize: 36, opacity: merged, transform: `scale(${0.6 + 0.4 * merged})`, boxShadow: `0 0 60px ${C.leaf}88` }}>⎇ {d.copy.merged}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 878, display: "flex", justifyContent: "center", opacity: remote, transform: `translateY(${(1 - remote) * 60}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "14px 40px", borderRadius: 18, border: `2px solid ${C.leaf}`, background: C.ink, fontFamily: F.display, fontWeight: 900, fontSize: 50, lineHeight: 1.1, textTransform: "uppercase", color: C.leaf, boxShadow: `0 0 60px ${C.leaf}44` }}>
          <svg width={46} height={46} viewBox="0 0 24 24" fill="none" stroke={C.leaf} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20" />
          </svg>
          {d.copy.remote}
        </div>
      </div>
      <AbsoluteFill style={{ background: C.leaf, opacity: interpolate(frame, [c2 + 24, c2 + 27, c2 + 40], [0, 0.12, 0], clamp), mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
}

/** Agents, and the gate a tester puts in front of production. */
export function Ai({ d, dur, voiceAt, cues, cjk }: SceneProps) {
  const frame = useCurrentFrame();
  const t = d.copy.ai;
  const c1 = cues[1] ?? voiceAt + 120;
  const c2 = cues[2] ?? voiceAt + 220;
  const punch = ramp(frame, c2 + 4, c2 + 22);
  const y0 = 540;
  const agentsY = [350, 540, 730];
  const nodes = pop(frame, voiceAt - 4);
  const agentAt = [0.42, 0.62, 0.8].map((k) => voiceAt + (c1 - voiceAt) * k);
  const gateAt = [0.05, 0.45, 0.68].map((k) => c1 + (c2 - c1) * k);
  const gateX = 1290;
  const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
  const bez = (x1: number, y1: number, x2: number, y2: number, k: number) => {
    const mx = (x1 + x2) / 2;
    const u = 1 - k;
    return { x: u ** 3 * x1 + 3 * u * u * k * mx + 3 * u * k * k * mx + k ** 3 * x2, y: u ** 3 * y1 + 3 * u * u * k * y1 + 3 * u * k * k * y2 + k ** 3 * y2 };
  };
  const box = (x: number, y: number, w: number, label: string, on: number, color: string, big = false) => (
    <div style={{ ...panel, position: "absolute", left: x - w / 2, top: y - (big ? 62 : 48), width: w, height: big ? 124 : 96, boxSizing: "border-box", display: "grid", placeItems: "center", borderColor: color, borderWidth: 2, fontFamily: F.sans, fontWeight: 700, fontSize: big ? 38 : 34, color: C.mist, opacity: on, transform: `scale(${0.6 + 0.4 * on})`, boxShadow: `0 0 ${36 * on}px ${color}44` }}>{label}</div>
  );
  // requests flowing through the graph; every fourth one is bad and stops at the gate once it is up
  const cycle = 78;
  const packets = Array.from({ length: 9 }, (_, i) => {
    const local = ((frame - voiceAt - i * 14) % (cycle * 1.6)) / cycle;
    if (frame - voiceAt - i * 14 < 0) return null;
    const lane = i % 3;
    if (frame < agentAt[lane]!) return null;
    const bad = i % 4 === 3;
    let pos: { x: number; y: number };
    if (local < 0.18) pos = bez(330, y0, 480, y0, local / 0.18);
    else if (local < 0.45) pos = bez(740, y0, 900, agentsY[lane]!, (local - 0.18) / 0.27);
    else if (local < 0.72) pos = bez(1100, agentsY[lane]!, gateX - 20, y0, (local - 0.45) / 0.27);
    else {
      const k = Math.min(1, (local - 0.72) / 0.28);
      if (bad && frame > c1) return { x: gateX - 26 - k * 40, y: y0 + k * k * 260, c: "#ff6b5e", o: 1 - k, key: i };
      pos = { x: gateX + 20 + k * 180, y: y0 };
      return { ...pos, c: C.leaf, o: 1 - Math.max(0, k - 0.8) * 5, key: i };
    }
    return { ...pos, c: bad ? "#ff6b5e" : C.leaf, o: local > 1 ? 0 : 1, key: i };
  });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - punch * 0.86, filter: punch > 0 ? `blur(${punch * 7}px)` : undefined, transform: `scale(${1 + punch * 0.06})` }}>
        <div style={{ position: "absolute", left: 120, top: 96, display: "flex", alignItems: "baseline", gap: 34, opacity: nodes }}>
          <span style={{ fontFamily: F.display, fontWeight: 900, fontSize: 130, lineHeight: 1, textTransform: "uppercase", color: C.mist }}>{t.title}</span>
          <span style={{ fontFamily: F.mono, fontSize: 38, color: C.leaf }}>{t.since}</span>
        </div>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          {agentsY.map((y, i) => {
            const on = ramp(frame, agentAt[i]! - 6, agentAt[i]! + 10);
            return (
              <g key={y} fill="none" stroke={C.mint} strokeWidth={4}>
                <path d={curve(740, y0, 900, y)} pathLength={100} strokeDasharray={`${on * 100} 200`} />
                <path d={curve(1100, y, gateX, y0)} pathLength={100} strokeDasharray={`${on * 100} 200`} />
              </g>
            );
          })}
          <line x1={320} y1={y0} x2={480} y2={y0} stroke={C.mint} strokeWidth={4} opacity={nodes} />
          <line x1={gateX} y1={y0} x2={gateX + 200} y2={y0} stroke={C.leaf} strokeWidth={5} opacity={nodes} />
          {packets.map((p) => p && <circle key={p.key} cx={p.x} cy={p.y} r={13} fill={p.c} opacity={p.o} style={{ filter: `drop-shadow(0 0 14px ${p.c})` }} />)}
          {/* the gate */}
          <rect x={gateX - 9} y={y0 - 250 * ramp(frame, c1 - 6, c1 + 12)} width={18} height={500 * ramp(frame, c1 - 6, c1 + 12)} rx={9} fill={C.signal} style={{ filter: `drop-shadow(0 0 24px ${C.signal})` }} />
        </svg>
        {box(220, y0, 220, t.input, nodes, "rgba(232,254,246,0.35)")}
        {box(610, y0, 280, t.orchestrator, pop(frame, voiceAt + 6), C.leaf, true)}
        {agentsY.map((y, i) => box(1000, y, 210, t.agents[i]!, pop(frame, agentAt[i]!, 11), C.mint))}
        {box(1640, y0, 300, t.out, nodes, C.leaf, true)}
        <div style={{ position: "absolute", left: 120, right: 120, top: 850, display: "flex", justifyContent: "center", gap: 28 }}>
          {t.gates.map((g, i) => {
            const s = pop(frame, gateAt[i]!, 11, 180);
            return (
              <div key={g} style={{ padding: "16px 34px", borderRadius: 999, border: `2px solid ${C.signal}`, background: `${C.signal}1f`, color: C.signal, fontFamily: F.mono, fontWeight: 700, fontSize: 34, opacity: s, transform: `translateY(${(1 - s) * 50}px)` }}>✓ {g}</div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: ramp(frame, c2 + 4, c2 + 12) }}>
        {t.punch.split(cjk ? /(?<=，)/ : /(?<=\.)\s/).map((line, i) => {
          // the second half lands with the verb that closes the sentence
          const s = pop(frame, i ? c2 + Math.round(Math.max(26, (dur - c2) * 0.45)) : c2 + 6, 10, 170);
          return (
            <div key={line} style={{ fontFamily: F.display, fontWeight: 900, fontSize: cjk ? 200 : 250, lineHeight: 1, textTransform: "uppercase", color: i ? C.leaf : C.mist, opacity: s, transform: `scale(${1.5 - 0.5 * s})`, textShadow: i ? `0 0 90px ${C.leaf}66` : `0 0 60px ${C.ink}` }}>{line}</div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
