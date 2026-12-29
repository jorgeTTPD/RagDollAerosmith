import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY_FONT, MONO_FONT, clamp01 } from "./beatUtils";
import type { SceneId } from "./types";
import type { Theme } from "./themes";
import type { Motion } from "./motions";

interface FrameOverlayProps {
  t: number;
  frame: number;
  sceneId: SceneId;
  beatPulse: number;
  downbeatPulse: number;
  cutIndex: number;
  cutAge: number;
  theme: Theme;
  motion: Motion;
}

const SCENES: SceneId[] = [
  "pickup",
  "phrase1a",
  "phrase1b",
  "ui1",
  "phrase2a",
  "ui2",
  "triple",
  "outro",
];

const SCENE_LABEL: Record<SceneId, string> = {
  pickup: "INTRO",
  phrase1a: "RAG DOLL",
  phrase1b: "HOT TRAMP",
  ui1: "BACK DOOR",
  phrase2a: "HOT TIME",
  ui2: "COME ON UP",
  triple: "DO ME x3",
  outro: "BEFORE?",
};

const rand = (seed: number): number => {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const GRAIN_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='180' height='180' filter='url(%23n)' opacity='0.62'/></svg>`;
const GRAIN_URI = `url("data:image/svg+xml,${encodeURIComponent(GRAIN_SVG)}")`;

const starPoints = (spikes: number, outer: number, inner: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(80 + Math.cos(a) * r).toFixed(1)},${(80 + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(" ");
};

const STAR_POINTS = starPoints(12, 74, 44);

const CornerBrackets: React.FC<{ color: string; opacity: number; inset?: number; size?: number }> = ({
  color,
  opacity,
  inset = 36,
  size = 72,
}) => {
  const base: React.CSSProperties = { position: "absolute", width: size, height: size, opacity };
  const w = 6;
  return (
    <>
      <div style={{ ...base, left: inset, top: inset, borderLeft: `${w}px solid ${color}`, borderTop: `${w}px solid ${color}` }} />
      <div style={{ ...base, right: inset, top: inset, borderRight: `${w}px solid ${color}`, borderTop: `${w}px solid ${color}` }} />
      <div style={{ ...base, left: inset, bottom: inset, borderLeft: `${w}px solid ${color}`, borderBottom: `${w}px solid ${color}` }} />
      <div style={{ ...base, right: inset, bottom: inset, borderRight: `${w}px solid ${color}`, borderBottom: `${w}px solid ${color}` }} />
    </>
  );
};

export const FrameOverlay: React.FC<FrameOverlayProps> = ({
  t,
  frame,
  sceneId,
  beatPulse,
  downbeatPulse,
  cutIndex,
  cutAge,
  theme,
  motion,
}) => {
  if (motion.id === "classic") return null;

  const sceneNum = String(SCENES.indexOf(sceneId) + 1).padStart(2, "0");
  const cutNum = String(cutIndex + 1).padStart(2, "0");
  const dir = cutIndex % 2 === 0 ? 1 : -1;

  if (motion.id === "cinema") {
    const bar = 56;
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 15, overflow: "hidden" }}>
        {/* Light leak */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(118deg, rgba(${theme.glowB},0.26) 0%, rgba(${theme.glowA},0.13) 26%, transparent 52%)`,
            transform: `translateX(${(Math.sin(t * 0.42) * 9).toFixed(2)}%)`,
            opacity: 0.4 + downbeatPulse * 0.28,
            mixBlendMode: "screen",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(300deg, rgba(${theme.glowA},0.2) 0%, transparent 42%)`,
            opacity: 0.35 + beatPulse * 0.15,
            mixBlendMode: "screen",
          }}
        />
        {/* Film grain */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: GRAIN_URI,
            backgroundSize: "240px 240px",
            backgroundPosition: `${(frame * 37) % 240}px ${(frame * 53) % 240}px`,
            opacity: 0.11,
            mixBlendMode: "overlay",
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 240px 76px rgba(0,0,0,0.74)",
          }}
        />
        {/* Letterbox bars */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: bar,
            background: "#000",
            borderBottom: `1px solid rgba(${theme.borderRgb},0.32)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 46px",
            fontFamily: MONO_FONT,
            fontSize: 13,
            letterSpacing: "0.3em",
            color: `rgba(${theme.textRgb},0.46)`,
          }}
        >
          <span>AEROSMITH · RAG DOLL</span>
          <span>{`REEL 01 · SCENE ${sceneNum} · ${SCENE_LABEL[sceneId]}`}</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: bar,
            background: "#000",
            borderTop: `1px solid rgba(${theme.borderRgb},0.32)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 46px",
            fontFamily: MONO_FONT,
            fontSize: 13,
            letterSpacing: "0.3em",
            color: `rgba(${theme.textRgb},0.46)`,
          }}
        >
          <span>{`T+${t.toFixed(2).padStart(5, "0")}S`}</span>
          <span>{`CUT ${cutNum} · 2.00:1`}</span>
        </div>
      </AbsoluteFill>
    );
  }

  if (motion.id === "glitch") {
    const decay = 1 - clamp01(cutAge / 0.18);
    const glitch = Math.max(decay, downbeatPulse * 0.35);
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 15, overflow: "hidden" }}>
        {/* Scanlines */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.075) 0px, rgba(255,255,255,0.075) 1px, transparent 1px, transparent 3px)",
            transform: `translateY(${(frame % 3) - 1}px)`,
            opacity: 0.38 + downbeatPulse * 0.25,
            mixBlendMode: "overlay",
          }}
        />
        {/* Chromatic edge strips */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 7,
            background: "rgba(0, 235, 255, 0.65)",
            mixBlendMode: "screen",
            opacity: 0.55 + glitch * 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 7,
            background: "rgba(255, 32, 96, 0.65)",
            mixBlendMode: "screen",
            opacity: 0.55 + glitch * 0.4,
          }}
        />
        {/* Horizontal glitch slices */}
        {glitch > 0.025 &&
          Array.from({ length: 8 }).map((_, i) => {
            const top = rand(cutIndex * 7 + i * 3.1 + frame * 0.01) * 96;
            const h = 1.2 + rand(cutIndex * 11 + i * 5.3) * 6;
            const shift = (rand(cutIndex * 5 + i * 9.7) - 0.5) * 190 * glitch * dir;
            const color = i % 3 === 0 ? theme.active : i % 3 === 1 ? theme.keyPast : theme.text;
            return (
              <div
                key={`slice-${i}`}
                style={{
                  position: "absolute",
                  left: "-4%",
                  width: "108%",
                  top: `${top}%`,
                  height: h,
                  background:
                    i % 2 === 0
                      ? `linear-gradient(90deg, transparent 0%, ${color} 18%, ${color} 82%, transparent 100%)`
                      : `linear-gradient(90deg, ${color} 0%, transparent 38%, ${color} 72%, transparent 100%)`,
                  transform: `translateX(${shift.toFixed(1)}px)`,
                  opacity: (0.25 + glitch * 0.5).toFixed(3),
                  mixBlendMode: "screen",
                }}
              />
            );
          })}
        {/* HUD */}
        <CornerBrackets color={theme.active} opacity={0.55 + downbeatPulse * 0.25} inset={30} size={54} />
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 40,
            fontFamily: MONO_FONT,
            fontSize: 13,
            letterSpacing: "0.26em",
            color: theme.active,
            opacity: 0.72,
            transform: `translateX(${((rand(cutIndex * 3.3) - 0.5) * 12 * glitch).toFixed(1)}px)`,
          }}
        >
          {`CH 03 // SIGNAL ${glitch > 0.45 ? "ERR" : "OK"}`}
        </div>
        <div
          style={{
            position: "absolute",
            right: 100,
            bottom: 42,
            fontFamily: MONO_FONT,
            fontSize: 13,
            letterSpacing: "0.26em",
            color: theme.active,
            opacity: 0.72,
          }}
        >
          {`CUT ${cutNum} // ${t.toFixed(2)}s`}
        </div>
      </AbsoluteFill>
    );
  }

  if (motion.id === "pop") {
    const cutPop = 1 - clamp01(cutAge / 0.24);
    const streak = Math.max(cutPop, downbeatPulse * 0.22);
    const burstScale = 1 + beatPulse * 0.12 + cutPop * 0.2;
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 15, overflow: "hidden" }}>
        {/* Radial speed lines */}
        {streak > 0.03 && (
          <div
            style={{
              position: "absolute",
              inset: "-10%",
              background: `repeating-conic-gradient(from ${(t * 26).toFixed(1)}deg at 50% 50%, rgba(${theme.scanRgb},0.55) 0deg 1.3deg, transparent 1.3deg 5deg)`,
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, transparent 0 34%, #000 56%, transparent 86%)",
              maskImage: "radial-gradient(circle at 50% 50%, transparent 0 34%, #000 56%, transparent 86%)",
              opacity: Math.min(0.75, streak * 0.65),
              transform: `scale(${(1.04 + cutPop * 0.22).toFixed(3)})`,
              mixBlendMode: "screen",
            }}
          />
        )}

        {/* Halftone corners */}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 34,
            width: 360,
            height: 360,
            backgroundImage: `radial-gradient(circle, ${theme.active} 2.4px, transparent 2.9px)`,
            backgroundSize: "16px 16px",
            WebkitMaskImage: "radial-gradient(circle at 0% 0%, #000 0%, transparent 66%)",
            maskImage: "radial-gradient(circle at 0% 0%, #000 0%, transparent 66%)",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 34,
            width: 340,
            height: 340,
            backgroundImage: `radial-gradient(circle, ${theme.keyPast} 2.4px, transparent 2.9px)`,
            backgroundSize: "16px 16px",
            WebkitMaskImage: "radial-gradient(circle at 100% 100%, #000 0%, transparent 66%)",
            maskImage: "radial-gradient(circle at 100% 100%, #000 0%, transparent 66%)",
            opacity: 0.42,
          }}
        />

        {/* Comic burst badge */}
        <div
          style={{
            position: "absolute",
            right: 54,
            top: 50,
            width: 160,
            height: 160,
            transform: `rotate(${(Math.sin(t * 2.6) * 5 - 8).toFixed(2)}deg) scale(${burstScale.toFixed(3)})`,
            transformOrigin: "50% 50%",
          }}
        >
          <svg width="160" height="160" viewBox="0 0 160 160">
            <polygon
              points={STAR_POINTS}
              fill={theme.active}
              stroke={theme.base}
              strokeWidth="7"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: DISPLAY_FONT,
              fontStyle: "italic",
              fontWeight: 900,
              fontSize: 31,
              letterSpacing: "-0.03em",
              color: theme.base,
              transform: "rotate(-10deg)",
            }}
          >
            RAG!
          </div>
        </div>

        {/* Thick comic frame */}
        <div
          style={{
            position: "absolute",
            inset: 16,
            border: `16px solid ${theme.text}`,
            borderRadius: 26,
            boxShadow: `0 0 0 6px ${theme.base}, 0 0 0 10px ${theme.active}, inset 0 0 0 5px rgba(0,0,0,0.38), 0 0 ${28 + beatPulse * 26}px rgba(${theme.cardGlowRgb},0.5)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (motion.id === "soft") {
    const b1x = Math.sin(t * 0.47) * 9;
    const b1y = Math.cos(t * 0.39) * 7;
    const b2x = Math.cos(t * 0.33 + 1.2) * 8;
    const b2y = Math.sin(t * 0.41 + 0.6) * 6;
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 15, overflow: "hidden" }}>
        {/* Bokeh suave */}
        <div
          style={{
            position: "absolute",
            left: `${(10 + b1x).toFixed(2)}%`,
            top: `${(8 + b1y).toFixed(2)}%`,
            width: 620,
            height: 620,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${theme.glowB},0.2) 0%, rgba(${theme.glowB},0.05) 42%, transparent 72%)`,
            filter: "blur(38px)",
            opacity: 0.65 + beatPulse * 0.15,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: `${(4 + b2x).toFixed(2)}%`,
            bottom: `${(2 + b2y).toFixed(2)}%`,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${theme.glowA},0.18) 0%, rgba(${theme.glowA},0.04) 45%, transparent 72%)`,
            filter: "blur(44px)",
            opacity: 0.6 + downbeatPulse * 0.15,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "48%",
            top: "42%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${theme.textRgb},0.08) 0%, transparent 70%)`,
            filter: "blur(30px)",
            transform: `translate(-50%, -50%) translate(${(b2x * 4).toFixed(1)}px, ${(b1y * 4).toFixed(1)}px)`,
            opacity: 0.55,
          }}
        />
        {/* Viñeta suave */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 170px 34px rgba(0,0,0,0.46)",
          }}
        />
        {/* Marco fino redondeado */}
        <div
          style={{
            position: "absolute",
            inset: 24,
            borderRadius: 34,
            border: `2px solid rgba(${theme.textRgb},${(0.26 + downbeatPulse * 0.08).toFixed(3)})`,
            boxShadow: `inset 0 0 0 1px rgba(${theme.baseRgb},0.5), 0 0 34px rgba(${theme.cardGlowRgb},0.14)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 36,
            borderRadius: 26,
            border: `1px solid rgba(${theme.textRgb},0.1)`,
          }}
        />
        {/* Etiquetas discretas */}
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 48,
            fontFamily: MONO_FONT,
            fontSize: 12,
            letterSpacing: "0.32em",
            color: `rgba(${theme.textRgb},0.42)`,
          }}
        >
          AEROSMITH · RAG DOLL
        </div>
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 48,
            fontFamily: MONO_FONT,
            fontSize: 12,
            letterSpacing: "0.32em",
            color: `rgba(${theme.textRgb},0.36)`,
          }}
        >
          {`${t.toFixed(2)}s`}
        </div>
      </AbsoluteFill>
    );
  }

  // whip
  const whip = 1 - clamp01(cutAge / motion.cutSec);
  const ease = 1 - Math.pow(1 - clamp01(cutAge / motion.cutSec), 3);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 15, overflow: "hidden" }}>
      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 190px 46px rgba(0,0,0,0.6)",
        }}
      />
      {/* Speed streaks */}
      {whip > 0.02 &&
        Array.from({ length: 10 }).map((_, i) => {
          const top = 5 + rand(i * 4.7 + 1.2) * 90;
          const width = 26 + rand(i * 8.1 + 3.4) * 54;
          const height = 1.5 + rand(i * 2.9 + 7.7) * 4.5;
          const color = i % 3 === 0 ? theme.active : theme.text;
          return (
            <div
              key={`whip-${i}`}
              style={{
                position: "absolute",
                left: `${(rand(i * 6.3) * 50 - 10).toFixed(1)}%`,
                top: `${top.toFixed(1)}%`,
                width: `${width.toFixed(1)}%`,
                height,
                background: `linear-gradient(90deg, transparent 0%, ${color} 35%, ${color} 65%, transparent 100%)`,
                transform: `translateX(${(dir * (1 - ease) * 1500).toFixed(1)}px)`,
                opacity: Math.min(0.85, whip * 0.8),
                mixBlendMode: "screen",
                borderRadius: 99,
              }}
            />
          );
        })}
      {/* Viewfinder brackets */}
      <CornerBrackets
        color={theme.active}
        opacity={0.75 + beatPulse * 0.2}
        inset={34 + (1 - ease) * 18}
        size={82}
      />
      <div
        style={{
          position: "absolute",
          left: 128,
          top: 42,
          fontFamily: MONO_FONT,
          fontSize: 13,
          letterSpacing: "0.26em",
          color: theme.active,
          opacity: 0.68,
        }}
      >
        {`WHIP // CUT ${cutNum}`}
      </div>
      <div
        style={{
          position: "absolute",
          right: 128,
          top: 42,
          fontFamily: MONO_FONT,
          fontSize: 13,
          letterSpacing: "0.26em",
          color: theme.active,
          opacity: 0.68,
        }}
      >
        {`${sceneNum} · ${SCENE_LABEL[sceneId]}`}
      </div>
    </AbsoluteFill>
  );
};
