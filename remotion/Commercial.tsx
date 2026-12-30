import React, { useState } from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { BeatId, CommercialData } from "../src/lib/commercial";
import { F, useLocaleFonts } from "./fonts";
import { Ai, Move, Origin, Quality, clamp, ease, type SceneProps } from "./scenes-story";
import { C, FPS } from "./types";

/* ------------------------------------------------------------------ */
/* Types & helpers                                                     */
/* ------------------------------------------------------------------ */

export type CommercialTiming = {
  bpm: number;
  bar: number;
  duration: number;
  voice: string;
  music: string;
  beats: Array<{ id: BeatId; bar: number; endBar: number; start: number; end: number; voiceStart: number; voiceEnd: number }>;
  sentences: Array<{ beat: number; text: string; start: number; end: number }>;
};

export type CommercialProps = { data: CommercialData; timing: CommercialTiming; siteUrl: string; captions?: boolean };

const sec = (s: number) => Math.round(s * FPS);
const OVERLAP = 10;

const Ctx = React.createContext<{ beatLen: number; energy: (frame: number) => number }>({ beatLen: 18, energy: () => 0 });

/** Spring that starts `delay` frames into the current Sequence. */
function useIn(delay = 0, damping = 16, stiffness = 140) {
  const frame = useCurrentFrame();
  return spring({ frame: frame - delay, fps: FPS, config: { damping, stiffness, mass: 0.8 } });
}

/** 0→1 decay on every beat — drives pulses that hit with the kick. */
function usePulse(absoluteFrame: number) {
  const { beatLen, energy } = React.useContext(Ctx);
  const local = (absoluteFrame % beatLen) / beatLen;
  return Math.exp(-local * 5) * energy(absoluteFrame);
}

function SafeImg({ src, style }: { src?: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  const url = src.startsWith("/") ? staticFile(src.slice(1)) : src;
  return <Img src={url} referrerPolicy="no-referrer" onError={() => setFailed(true)} maxRetries={2} style={style} />;
}

function tokens(text: string, cjk: boolean): string[] {
  return cjk ? (text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+/g) ?? [text]) : text.split(/\s+/);
}

function fit(text: string, width: number, max: number, ratio = 0.52) {
  const len = Array.from(text).reduce((n, ch) => n + (/[　-鿿]/.test(ch) ? 1.9 : 1), 0) || 1;
  return Math.min(max, width / (len * ratio));
}

function parseMetric(v: string) {
  const m = v.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
  return m ? { pre: m[1]!, n: Number(m[2]!.replace(",", ".")), post: m[3]! } : null;
}

function Count({ value, from, dur = 36, style }: { value: string; from: number; dur?: number; style: React.CSSProperties }) {
  const frame = useCurrentFrame();
  const p = parseMetric(value);
  if (!p) return <span style={style}>{value}</span>;
  const k = interpolate(frame, [from, from + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.exp) });
  return (
    <span style={{ ...style, fontVariantNumeric: "tabular-nums" }}>
      {p.pre}
      {Math.round(p.n * k)}
      {p.post}
    </span>
  );
}

/** Words slam in one by one (kinetic typography). */
function Slam({ text, cjk, from, every, style, accentLast = true }: { text: string; cjk: boolean; from: number; every: number; style: React.CSSProperties; accentLast?: boolean }) {
  const frame = useCurrentFrame();
  const words = tokens(text, cjk);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: cjk ? 0 : "0 0.28em", ...style }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - from - i * every, fps: FPS, config: { damping: 13, stiffness: 180 } });
        const last = accentLast && i === words.length - 1;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(s, [0, 0.3], [0, 1], clamp),
              transform: `scale(${1.7 - 0.7 * s}) translateY(${(1 - s) * 30}px)`,
              filter: `blur(${(1 - s) * 10}px)`,
              color: last ? C.leaf : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Backdrop                                                            */
/* ------------------------------------------------------------------ */

function Backdrop() {
  const frame = useCurrentFrame();
  const pulse = usePulse(frame);
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1100px 800px at ${70 + Math.sin(t / 3) * 10}% ${20 + Math.cos(t / 4) * 10}%, ${C.forest}${Math.round(60 + pulse * 70).toString(16)}, transparent 70%), radial-gradient(900px 700px at ${15 + Math.cos(t / 5) * 8}% 95%, ${C.leaf}22, transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(to right, rgba(232,254,246,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,254,246,0.04) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `perspective(900px) rotateX(58deg) translateY(${(t * 40) % 96}px) scale(2.2)`,
          transformOrigin: "50% 100%",
          maskImage: "linear-gradient(to top, black 10%, transparent 75%)",
          opacity: 0.9,
        }}
      />
      <Particles />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6))" }} />
      <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.06, mixBlendMode: "overlay" }}>
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 10} />
        </filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
}

function Particles() {
  const frame = useCurrentFrame();
  const dots = React.useMemo(
    () => Array.from({ length: 46 }, (_, i) => ({ x: (i * 397) % 1920, y: (i * 613) % 1080, r: 1 + ((i * 7) % 3), s: 0.2 + ((i * 13) % 10) / 20 })),
    [],
  );
  return (
    <AbsoluteFill>
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top: (d.y - frame * d.s + 1080 * 4) % 1080,
            width: d.r * 2,
            height: d.r * 2,
            borderRadius: d.r,
            background: i % 5 ? "rgba(232,254,246,0.25)" : C.leaf,
            opacity: 0.35 + 0.35 * Math.sin(frame / 20 + i),
          }}
        />
      ))}
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

/** Company logo in one color on the dark stage; opaque app icons keep theirs. */
function LogoMark({ src, icon, height, maxWidth }: { src: string; icon?: boolean; height: number; maxWidth: number }) {
  return icon ? (
    <SafeImg src={src} style={{ height, width: height, objectFit: "contain", borderRadius: height * 0.22 }} />
  ) : (
    <SafeImg src={src} style={{ height, maxWidth, objectFit: "contain", filter: "grayscale(1) brightness(0) invert(1)" }} />
  );
}

function Hook({ d, dur, voiceAt, cjk }: SceneProps) {
  const frame = useCurrentFrame();
  const logo = useIn(4, 12);
  const open = interpolate(frame, [voiceAt - 14, voiceAt + 6], [0, 1], { ...clamp, easing: ease });
  const rows = [0, 1, 2].map((r) => d.wall.filter((_, i) => i % 3 === r));
  return (
    <AbsoluteFill>
      {/* wall of work, tilted and drifting */}
      <AbsoluteFill style={{ opacity: 0.55 * open, transform: "perspective(1800px) rotateX(18deg) rotateZ(-8deg) scale(1.35)", transformOrigin: "50% 50%" }}>
        {rows.map((row, r) => (
          <div key={r} style={{ position: "absolute", left: 0, top: 120 + r * 300, display: "flex", gap: 28, transform: `translateX(${(r % 2 ? -1 : 1) * frame * 1.6 - 400}px)` }}>
            {[...row, ...row].map((src, i) => (
              <div key={i} style={{ width: 460, height: 270, borderRadius: 18, overflow: "hidden", background: C.panel, border: "1px solid rgba(232,254,246,0.12)", flexShrink: 0 }}>
                <SafeImg src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, ${C.ink}ee 30%, ${C.ink}99 70%)`, opacity: open }} />
      {/* opening sting */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - open }}>
        <div style={{ width: interpolate(frame, [0, 30], [0, 900], { ...clamp, easing: ease }), height: 2, background: C.leaf, boxShadow: `0 0 30px ${C.leaf}` }} />
        <div style={{ position: "absolute", width: 150, height: 150, borderRadius: 30, background: C.leaf, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 900, fontSize: 110, color: C.ink, transform: `scale(${logo})`, boxShadow: `0 0 ${80 * logo}px ${C.leaf}88` }}>H</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 140px" }}>
        <Slam text={d.copy.hook} cjk={cjk} from={voiceAt} every={cjk ? 3 : 7} style={{ fontFamily: F.display, fontWeight: 900, fontSize: fit(d.copy.hook, 2600, 180), lineHeight: 0.95, textTransform: "uppercase", color: C.mist, textAlign: "center" }} />
      </AbsoluteFill>
      <ExitFlash dur={dur} />
    </AbsoluteFill>
  );
}

function Scale({ d, dur, voiceAt, cues }: SceneProps) {
  const frame = useCurrentFrame();
  const halves = d.proof.map((p, i) => {
    const at = cues[i] ?? voiceAt + Math.round(dur * 0.32) * i;
    return { ...p, at };
  });
  // the first number owns the whole frame until the second one pushes it aside
  const share = spring({ frame: frame - (halves[1]?.at ?? dur) + 10, fps: FPS, config: { damping: 20, stiffness: 110 } });
  const lerp = (a: number, b: number) => a + (b - a) * share;
  return (
    <AbsoluteFill>
      {halves.map((p, i) => {
        const s = spring({ frame: frame - p.at + 6, fps: FPS, config: { damping: 18, stiffness: 120 } });
        return (
          <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: i ? lerp(1920, 960) : 0, width: i ? 960 : lerp(1920, 960), overflow: "hidden" }}>
            <SafeImg src={p.cover} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.5 - (frame / dur) * 0.2})`, filter: "blur(30px) saturate(1.5)", opacity: 0.8 }} />
            <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.ink}66 0%, ${C.ink}88 45%, ${C.ink}f5 100%)` }} />
            <div style={{ position: "absolute", left: i ? 80 : lerp(980, 80), width: 800, top: i ? 100 : lerp(270, 100), height: i ? 370 : lerp(460, 370), borderRadius: 24, overflow: "hidden", border: "1px solid rgba(232,254,246,0.25)", boxShadow: "0 50px 110px rgba(0,0,0,0.6)", transform: `perspective(1600px) rotateX(${14 - 10 * s}deg) rotateY(${(i ? -1 : 1) * (9 - (frame / dur) * 6)}deg) translateY(${(1 - s) * 140}px)` }}>
              <SafeImg src={p.cover} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 - (frame / dur) * 0.1})` }} />
            </div>
            <div style={{ position: "absolute", left: i ? 80 : lerp(120, 80), width: 800, bottom: i ? 150 : lerp(290, 150) }}>
              {p.logo && <LogoMark src={p.logo} height={56} maxWidth={300} />}
              <Count value={p.value} from={p.at + 4} style={{ display: "block", marginTop: 20, fontFamily: F.display, fontWeight: 900, fontSize: 250, lineHeight: 0.9, color: C.leaf, textShadow: `0 0 60px ${C.leaf}55` }} />
              <div style={{ marginTop: 14, fontFamily: F.sans, fontWeight: 600, fontSize: 40, lineHeight: 1.2, minHeight: 96, color: C.mist, maxWidth: 780 }}>{p.label}</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 6, marginLeft: lerp(960, -3), background: C.leaf }} />
    </AbsoluteFill>
  );
}

function Apps({ d, dur, voiceAt }: SceneProps) {
  const frame = useCurrentFrame();
  const title = useIn(voiceAt - 6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 60, width: 480, display: "flex", alignItems: "center", fontFamily: F.display, fontWeight: 900, fontSize: d.locale === "zh" ? 110 : 128, lineHeight: 0.95, textTransform: "uppercase", color: C.mist, opacity: title, transform: `translateX(${(1 - title) * -80}px)` }}>
        <span>{d.copy.appsTitle}</span>
      </div>
      <AbsoluteFill style={{ perspective: 1800 }}>
        {d.apps.map((a, i) => {
          const s = spring({ frame: frame - voiceAt - i * 8, fps: FPS, config: { damping: 15, stiffness: 110 } });
          const x = 620 + i * 312;
          const rot = -14 + Math.sin(frame / 40 + i) * 4;
          const shot = a.shots.length ? a.shots[Math.floor((frame / FPS / 1.6 + i) % a.shots.length)] : undefined;
          return (
            <div key={a.name} style={{ position: "absolute", left: x, top: 150 + (i % 2) * 70, width: 286, transform: `translateY(${(1 - s) * 800 + Math.sin(frame / 32 + i * 1.7) * 10}px) rotateY(${rot}deg)`, transformStyle: "preserve-3d" }}>
              <div style={{ height: 610, borderRadius: 44, padding: 10, background: "#0d0f0e", border: "2px solid rgba(232,254,246,0.25)", boxShadow: `0 60px 120px rgba(0,0,0,0.7), 0 0 80px ${C.forest}55` }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 34, overflow: "hidden", background: C.panel }}>
                  <SafeImg src={shot} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                </div>
              </div>
              <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: F.sans, fontWeight: 700, fontSize: 23, whiteSpace: "nowrap", color: C.mist }}>
                {a.icon && (
                  <span style={{ width: 48, height: 48, borderRadius: 12, overflow: "hidden", background: "#fff", flexShrink: 0 }}>
                    <SafeImg src={a.icon} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </span>
                )}
                {a.name}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
      <ExitFlash dur={dur} />
    </AbsoluteFill>
  );
}

function Range({ d, dur, voiceAt }: SceneProps) {
  const frame = useCurrentFrame();
  const title = useIn(voiceAt - 4);
  const items = d.tech;
  const lines = d.copy.rangeTitle.split(/(?<=\.)\s|(?<=，)/);
  // technologies light up as they are named
  const said = [/^angular/i, /^micro/i, /^python/i, /\.net/i, /^node/i, /^flutter/i];
  const span = Math.max(60, dur - voiceAt - 34);
  return (
    <AbsoluteFill>
      {items.map((w, i) => {
        const ring = i % 3;
        const n = items.filter((_, k) => k % 3 === ring).length;
        const idx = Math.floor(i / 3);
        const a = (idx / n) * Math.PI * 2 + frame / (240 + ring * 90) * (ring % 2 ? -1 : 1);
        const rx = 520 + ring * 230;
        const ry = 230 + ring * 95;
        const z = Math.sin(a);
        const s = spring({ frame: frame - voiceAt - i * 1.5, fps: FPS, config: { damping: 16 } });
        const order = said.findIndex((re) => re.test(w));
        const hot = order < 0 ? 0 : interpolate(frame, [voiceAt + (order / said.length) * span, voiceAt + (order / said.length) * span + 12], [0, 1], { ...clamp, easing: ease });
        return (
          <div
            key={w}
            style={{
              position: "absolute",
              // named technologies leave the orbit and line up under the title
              left: interpolate(hot, [0, 1], [960 + Math.cos(a) * rx, 960 + (order - 2.5) * 285 - (order < 2 ? 20 : 0)]),
              top: interpolate(hot, [0, 1], [540 + z * ry, 800]),
              transform: `translate(-50%, -50%) scale(${interpolate(hot, [0, 1], [0.7 + 0.35 * (z + 1) / 2, 1.15]) * s})`,
              opacity: Math.max(hot, 0.35 + 0.65 * (z + 1) / 2) * s,
              padding: "12px 24px",
              borderRadius: 999,
              border: `1px solid ${hot > 0.5 ? C.leaf : "rgba(232,254,246,0.22)"}`,
              background: hot > 0.5 ? C.leaf : "rgba(16,29,23,0.8)",
              boxShadow: `0 0 ${50 * hot}px ${C.leaf}88`,
              fontWeight: hot > 0.5 ? 700 : 400,
              fontFamily: F.mono,
              fontSize: 26,
              color: hot > 0.5 ? C.ink : C.mist,
              whiteSpace: "nowrap",
              zIndex: hot > 0.5 ? 40 : Math.round(z * 10) + 10,
            }}
          >
            {w}
          </div>
        );
      })}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", zIndex: 30 }}>
        <div style={{ marginTop: -80, textAlign: "center", opacity: title, transform: `scale(${0.85 + 0.15 * title})` }}>
          <div style={{ fontFamily: F.display, fontWeight: 900, fontSize: fit(lines.reduce((a, b) => (a.length > b.length ? a : b)), 1000, 190), lineHeight: 0.95, textTransform: "uppercase", color: C.mist, textShadow: `0 0 40px ${C.ink}, 0 0 90px ${C.ink}` }}>
            {lines.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

function People({ d, dur, voiceAt, cjk }: SceneProps) {
  const frame = useCurrentFrame();
  const title = useIn(voiceAt - 6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: F.mono, fontSize: 30, letterSpacing: 4, color: C.mint, textTransform: "uppercase", opacity: title }}>
        {d.copy.peopleTitle} · LinkedIn
      </div>
      {d.quotes.map((q, i) => {
        const at = voiceAt + i * Math.round((dur * 0.55) / Math.max(1, d.quotes.length));
        const s = spring({ frame: frame - at, fps: FPS, config: { damping: 16, stiffness: 120 } });
        const col = i % 2;
        const row = Math.floor(i / 2);
        return (
          <div
            key={q.name}
            style={{
              position: "absolute",
              left: 120 + col * 860,
              top: 220 + row * 360 + col * 50,
              width: 800,
              height: 320,
              boxSizing: "border-box",
              overflow: "hidden",
              padding: "34px 40px",
              borderRadius: 24,
              background: "rgba(16,29,23,0.9)",
              border: `1px solid ${i === Math.min(d.quotes.length - 1, Math.floor(interpolate(frame, [voiceAt, voiceAt + dur * 0.55], [0, d.quotes.length], clamp))) ? `${C.leaf}88` : "rgba(232,254,246,0.12)"}`,
              boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
              transform: `translateY(${(1 - s) * 120}px) rotate(${(col ? 1.5 : -1.5) * (1 - s * 0.6)}deg)`,
              opacity: s,
            }}
          >
            <div style={{ fontFamily: F.display, fontWeight: 900, fontSize: 90, lineHeight: 0.6, color: C.leaf }}>“</div>
            <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: q.text.length > 110 ? 30 : 34, lineHeight: 1.35, color: C.mist }}>{q.text}</div>
            <div style={{ marginTop: 18, fontFamily: F.mono, fontSize: 22, color: C.mint }}>— {q.name}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function Reveal({ d, dur, voiceAt }: SceneProps) {
  const frame = useCurrentFrame();
  const flash = interpolate(frame, [0, 3, 16], [0, 1, 0], clamp);
  const photo = useIn(2, 18, 90);
  const ring = interpolate(frame, [0, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const name = d.displayName.toUpperCase();
  const sweep = interpolate(frame, [6, 50], [-40, 140], clamp);
  const full = Math.floor(interpolate(frame, [voiceAt + 26, voiceAt + 26 + d.fullName.length * 1.3], [0, d.fullName.length], clamp));
  const role = useIn(voiceAt + 60);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 960, top: 540, width: 1600 * ring, height: 1600 * ring, marginLeft: -800 * ring, marginTop: -800 * ring, borderRadius: "50%", border: `3px solid ${C.leaf}`, opacity: 1 - ring }} />
      {d.photoSrc && (
        <div style={{ position: "absolute", right: 150, top: 150, width: 600, height: 760, borderRadius: 28, overflow: "hidden", transform: `scale(${0.9 + 0.1 * photo}) translateX(${(1 - photo) * 120}px)`, opacity: photo, boxShadow: `0 80px 200px -40px ${C.forest}` }}>
          <SafeImg src={d.photoSrc} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", transform: `scale(${1.12 - frame / dur * 0.08})` }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, transparent ${sweep - 20}%, rgba(255,255,255,0.35) ${sweep}%, transparent ${sweep + 20}%)`, mixBlendMode: "overlay" }} />
          <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 0 2px ${C.leaf}66`, borderRadius: 28 }} />
        </div>
      )}
      <div style={{ position: "absolute", left: 120, top: 330 }}>
        <div style={{ display: "flex", fontFamily: F.display, fontWeight: 900, fontSize: fit(name, 960, 300, 0.56), lineHeight: 0.85, color: C.leaf, letterSpacing: -4, textShadow: `0 0 80px ${C.leaf}55` }}>
          {Array.from(name).map((ch, i) => {
            const s = spring({ frame: frame - 4 - i * 2, fps: FPS, config: { damping: 10, stiffness: 200 } });
            return (
              <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - s) * 160}px) scale(${1.3 - 0.3 * s})`, opacity: s }}>
                {ch}
              </span>
            );
          })}
        </div>
        <div style={{ marginTop: 30, fontFamily: F.mono, fontSize: 44, color: C.mist, minHeight: 60 }}>
          {d.fullName.slice(0, full)}
          {full < d.fullName.length && <span style={{ color: C.leaf }}>▍</span>}
        </div>
        <div style={{ marginTop: 24, display: "inline-block", padding: "14px 28px", borderRadius: 14, border: `2px solid ${C.leaf}`, fontFamily: F.sans, fontWeight: 700, fontSize: 44, color: C.leaf, opacity: role, transform: `translateY(${(1 - role) * 20}px)` }}>
          {d.role}
        </div>
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
}

function Cta({ d, voiceAt, cjk, siteUrl, endAt }: SceneProps & { siteUrl: string; endAt: number }) {
  const frame = useCurrentFrame();
  const end = interpolate(frame, [endAt, endAt + 14], [0, 1], { ...clamp, easing: ease });
  const url = siteUrl.replace(/^https?:\/\//, "");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - end, transform: `scale(${1 - end * 0.06})` }}>
        <Slam text={d.copy.cta} cjk={cjk} from={voiceAt + 20} every={cjk ? 3 : 6} style={{ fontFamily: F.display, fontWeight: 900, fontSize: fit(d.copy.cta, 1700, 200), lineHeight: 0.95, textTransform: "uppercase", color: C.mist, maxWidth: 1700 }} />
        <div style={{ marginTop: 50, display: "flex", gap: 26, opacity: interpolate(frame, [voiceAt + 40, voiceAt + 56], [0, 1], clamp) }}>
          {[url, d.email].filter(Boolean).map((v) => (
            <div key={v} style={{ padding: "22px 34px", borderRadius: 16, background: C.leaf, color: C.ink, fontFamily: F.mono, fontWeight: 700, fontSize: 36 }}>
              {v}
            </div>
          ))}
        </div>
        {d.availability && (
          <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 14, fontFamily: F.mono, fontSize: 26, color: C.leaf, opacity: interpolate(frame, [voiceAt + 56, voiceAt + 70], [0, 1], clamp) }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: C.leaf, boxShadow: `0 0 ${12 + Math.sin(frame / 5) * 8}px ${C.leaf}` }} />
            {d.availability}
          </div>
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, overflow: "hidden", opacity: 0.85 * (1 - end), maskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)" }}>
        <div style={{ display: "flex", gap: 40, transform: `translateX(${-frame * 2.4}px)` }}>
          {[...d.logos, ...d.logos, ...d.logos].map((l, i) => (
            <div key={i} style={{ height: 70, padding: "0 14px", display: "grid", placeItems: "center", flexShrink: 0 }}>
              <LogoMark src={l.src} icon={l.icon} height={l.icon ? 56 : 44} maxWidth={200} />
            </div>
          ))}
        </div>
      </div>
      {/* End card */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: end }}>
        <div style={{ width: 130, height: 130, borderRadius: 28, background: C.leaf, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 900, fontSize: 96, color: C.ink, boxShadow: `0 0 80px ${C.leaf}88` }}>H</div>
        <div style={{ marginTop: 30, fontFamily: F.display, fontWeight: 900, fontSize: 200, lineHeight: 0.9, color: C.leaf }}>{d.displayName.toUpperCase()}</div>
        <div style={{ marginTop: 16, fontFamily: F.mono, fontSize: 34, color: C.mist }}>{d.fullName} · {d.role}</div>
        <div style={{ marginTop: 14, fontFamily: F.mono, fontSize: 30, color: C.mint }}>{url}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

function ExitFlash({ dur }: { dur: number }) {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [dur - 6, dur - 2, dur + 4], [0, 0.18, 0], clamp);
  return <AbsoluteFill style={{ background: C.leaf, opacity: o, mixBlendMode: "screen" }} />;
}

/** In Chinese only the Latin words take spaces, never before punctuation. */
const latinGap = (a: string, b: string) => (/[\w.%+]$/.test(a) && !/^[，。：；、！？]/.test(b)) || (/^[\w.%+]/.test(b) && !/[，。：；、！？]$/.test(a));

/** Minimal captions, low on the frame, for viewers watching without sound. */
function Captions({ timing, cjk }: { timing: CommercialTiming; cjk: boolean }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = timing.sentences.find((x) => t >= x.start - 0.05 && t <= x.end + 0.2);
  if (!s) return null;
  const words = tokens(s.text, cjk);
  const per = cjk ? 24 : 12;
  const chunks = Math.max(1, Math.ceil(words.length / per));
  const size = Math.ceil(words.length / chunks);
  // break lines at punctuation when there is some close to the even split
  const cuts = [0];
  for (let k = 1; k < chunks; k++) {
    const mid = k * size;
    const near = words.map((w, i) => (/[,:;—，：；、。]$/.test(w) ? i + 1 : -1)).filter((i) => i > 0 && Math.abs(i - mid) <= (cjk ? 7 : 4));
    cuts.push(near.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0] ?? mid);
  }
  cuts.push(words.length);
  const prog = interpolate(t, [s.start, s.end], [0, words.length], clamp);
  const chunk = Math.max(0, cuts.findIndex((c, i) => i < chunks && prog < cuts[i + 1]!));
  const from = prog >= words.length ? cuts[chunks - 1]! : cuts[chunk]!;
  const shown = words.slice(from, prog >= words.length ? words.length : cuts[chunk + 1]);
  const now = prog - from;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: 1600, padding: "12px 28px", borderRadius: 14, background: "rgba(7,16,12,0.78)", textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 32, lineHeight: 1.3 }}>
        {shown.map((w, i) => (
          <span key={i} style={{ color: i <= now ? C.mist : "rgba(232,254,246,0.45)" }}>
            {w}
            {i < shown.length - 1 && (!cjk || latinGap(w, shown[i + 1]!)) ? " " : ""}
          </span>
        ))}
      </div>
    </div>
  );
}

/** One segment per chapter, filling as the story goes. */
function Chapters({ timing }: { timing: CommercialTiming }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 44, display: "flex", gap: 8 }}>
      {timing.beats.map((b, i) => (
        <div key={b.id} style={{ flex: b.end - b.start, height: 4, borderRadius: 2, background: "rgba(232,254,246,0.16)", overflow: "hidden" }}>
          <div style={{ width: `${interpolate(t, [i ? b.start : 0, b.end], [0, 100], clamp)}%`, height: "100%", background: C.leaf }} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

export const Commercial: React.FC<CommercialProps> = ({ data, timing, siteUrl, captions = true }) => {
  useLocaleFonts(data.locale);
  const { durationInFrames } = useVideoConfig();
  const cjk = data.locale === "zh";
  const beatLen = Math.round((60 / timing.bpm) * FPS);
  const at = (id: BeatId) => timing.beats.find((b) => b.id === id)!;

  // Energy follows the score: quiet intro, drums from "move", break before the reveal.
  const energy = (f: number) => {
    const t = f / FPS;
    if (t < at("move").start) return 0.15;
    if (t < at("range").start) return 0.6;
    if (t < at("people").start) return 1;
    if (t < at("reveal").start) return 0.25;
    return 1;
  };

  const speaking = (t: number) => timing.sentences.some((s) => t >= s.start - 0.2 && t <= s.end + 0.15);
  const musicVolume = (f: number) => {
    const t = f / FPS;
    const base = speaking(t) ? 0.42 : 0.85;
    const fade = interpolate(f, [durationInFrames - 50, durationInFrames - 2], [1, 0], clamp);
    return base * fade;
  };

  const scenes: Array<{ id: BeatId; cut: Cut; el: (p: SceneProps) => React.ReactNode }> = [
    { id: "hook", cut: "zoom", el: (p) => <Hook {...p} /> },
    { id: "origin", cut: "zoom", el: (p) => <Origin {...p} /> },
    { id: "move", cut: "wipe", el: (p) => <Move {...p} /> },
    { id: "quality", cut: "push", el: (p) => <Quality {...p} /> },
    { id: "scale", cut: "wipe", el: (p) => <Scale {...p} /> },
    { id: "apps", cut: "push", el: (p) => <Apps {...p} /> },
    { id: "range", cut: "zoom", el: (p) => <Range {...p} /> },
    { id: "ai", cut: "wipe", el: (p) => <Ai {...p} /> },
    { id: "people", cut: "push", el: (p) => <People {...p} /> },
    { id: "reveal", cut: "zoom", el: (p) => <Reveal {...p} /> },
    { id: "cta", cut: "zoom", el: (p) => <Cta {...p} siteUrl={siteUrl} endAt={sec(at("cta").voiceEnd - at("cta").start) + 24} /> },
  ];

  return (
    <Ctx.Provider value={{ beatLen, energy }}>
      <AbsoluteFill style={{ backgroundColor: C.ink }}>
        <Backdrop />
        {scenes.map(({ id, cut, el }, i) => {
          const b = at(id);
          const from = i === 0 ? 0 : sec(b.start);
          const to = i === scenes.length - 1 ? durationInFrames : sec(timing.beats[i + 1]!.start) + OVERLAP;
          const dur = to - from;
          const voiceAt = sec(b.voiceStart) - from;
          const cues = timing.sentences.filter((x) => x.beat === i).map((x) => sec(x.start) - from);
          return (
            <Sequence key={id} from={from} durationInFrames={dur} name={id}>
              <Transition dur={dur} cut={i ? cut : "zoom"} next={scenes[i + 1]?.cut}>
                {el({ d: data, dur, voiceAt, cues, cjk })}
              </Transition>
            </Sequence>
          );
        })}
        <Chapters timing={timing} />
        {captions && <Captions timing={timing} cjk={cjk} />}
        <Audio src={staticFile(timing.voice.replace(/^\//, ""))} />
        <Audio src={staticFile(timing.music.replace(/^\//, ""))} volume={musicVolume} />
      </AbsoluteFill>
    </Ctx.Provider>
  );
};

type Cut = "zoom" | "push" | "wipe";

/** Scene changes on the downbeat: zoom-through, sideways whip or a diagonal wipe led by a light edge. */
function Transition({ dur, cut, next, children }: { dur: number; cut: Cut; next?: Cut; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, OVERLAP], [0, 1], { ...clamp, easing: ease });
  const exit = next ? interpolate(frame, [dur - OVERLAP, dur], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) : 0;
  const style: React.CSSProperties = { opacity: 1 };
  const move: string[] = [];
  let blur = 0;
  let edge: number | null = null;
  if (enter < 1) {
    if (cut === "zoom") {
      style.opacity = enter;
      move.push(`scale(${0.92 + 0.08 * enter})`);
      blur += (1 - enter) * 8;
    } else if (cut === "push") {
      move.push(`translateX(${(1 - enter) * 100}%)`);
      blur += (1 - enter) * 6;
    } else {
      edge = interpolate(frame, [0, OVERLAP], [-20, 120], { ...clamp, easing: Easing.inOut(Easing.quad) });
      style.clipPath = `polygon(0 0, ${edge + 12}% 0, ${edge - 12}% 100%, 0 100%)`;
    }
  }
  if (exit > 0) {
    if (next === "push") move.push(`translateX(${-interpolate(frame, [dur - OVERLAP, dur], [0, 1], { ...clamp, easing: ease }) * 100}%)`);
    else if (next === "zoom") {
      style.opacity = Math.min(Number(style.opacity), 1 - exit);
      move.push(`scale(${1 + exit * 0.12})`);
      blur += exit * 10;
    } else {
      // the mirror image of the wipe coming in, so the two scenes never overlap
      const e = interpolate(frame, [dur - OVERLAP, dur], [-20, 120], { ...clamp, easing: Easing.inOut(Easing.quad) });
      style.clipPath = `polygon(${e + 12}% 0, 140% 0, 140% 100%, ${e - 12}% 100%)`;
    }
  }
  if (blur > 0) style.filter = `blur(${blur}px)`;
  if (move.length) style.transform = move.join(" ");
  return (
    <>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {edge !== null && <AbsoluteFill style={{ background: C.leaf, clipPath: `polygon(${edge + 11}% 0, ${edge + 14}% 0, ${edge - 10}% 100%, ${edge - 13}% 100%)`, boxShadow: `0 0 60px ${C.leaf}` }} />}
    </>
  );
}
