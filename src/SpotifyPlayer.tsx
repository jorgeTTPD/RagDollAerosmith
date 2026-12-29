import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { DISPLAY_FONT, MONO_FONT, clamp01, formatClock } from "./beatUtils";
import type { LyricPhrase, SceneId } from "./types";
import type { Theme } from "./themes";

interface SpotifyPlayerProps {
  t: number;
  startSec: number;
  audioTotalDuration: number;
  title: string;
  artist: string;
  album: string;
  coverFile: string;
  sceneId: SceneId;
  beatPulse: number;
  downbeatPulse: number;
  cutIndex: number;
  clipKey: number;
  clipStartFrame: number;
  energy: number;
  bass: number;
  bpm: number;
  clipCount: number;
  brollClip: string;
  activeTicker?: LyricPhrase;
  theme: Theme;
}

export const SpotifyPlayer: React.FC<SpotifyPlayerProps> = ({
  t,
  startSec,
  audioTotalDuration,
  title,
  artist,
  album,
  coverFile,
  sceneId,
  beatPulse,
  downbeatPulse,
  cutIndex,
  clipKey,
  clipStartFrame,
  energy,
  bass,
  bpm,
  clipCount,
  brollClip,
  activeTicker,
  theme,
}) => {
  const isUiHero = sceneId === "ui1" || sceneId === "ui2" || sceneId === "pickup";
  const isSplit = sceneId === "ui2";

  // Dynamic position choreography per scene
  let left = 50;
  let top = 50;
  let scale = 1.0;
  let rotY = 0;
  let rotZ = 0;
  let opacity = 1;

  switch (sceneId) {
    case "pickup":
      left = 50;
      top = 50;
      scale = 0.96 + beatPulse * 0.04;
      rotY = -4;
      break;
    case "phrase1a":
      left = 25;
      top = 53;
      scale = 0.64;
      rotY = 12;
      rotZ = -2.2;
      opacity = 0.92;
      break;
    case "phrase1b":
      left = 76;
      top = 52;
      scale = 0.58;
      rotY = -12;
      rotZ = 2.4;
      opacity = 0.9;
      break;
    case "ui1":
      left = 50;
      top = 50;
      scale = 1.04 + beatPulse * 0.03;
      rotY = -5;
      rotZ = 0.6;
      break;
    case "phrase2a":
      left = 74;
      top = 68;
      scale = 0.54;
      rotY = -12;
      rotZ = 2.0;
      opacity = 0.9;
      break;
    case "ui2":
      left = 50;
      top = 50;
      scale = 1.06 + beatPulse * 0.025;
      rotY = 4;
      rotZ = -0.6;
      break;
    case "triple":
      left = 21;
      top = 83;
      scale = 0.4;
      rotY = 12;
      rotZ = -1.8;
      opacity = 0.84;
      break;
    case "outro":
      left = 50;
      top = t > 21.25 ? 50 : 80;
      scale = t > 21.25 ? Math.min(1.02, 0.72 + (t - 21.25) * 0.42) : 0.5;
      rotY = 0;
      opacity = t > 21.25 ? Math.min(1, 0.4 + (t - 21.25) * 1.4) : 0.38;
      break;
  }

  const cardWidth = isSplit ? 1240 : 1040;
  const cardHeight = isSplit ? 580 : 540;
  const trackTime = startSec + t;
  const progressPct = clamp01(trackTime / audioTotalDuration) * 100;
  const bars = 24;
  const clipZoom = 1.06 + beatPulse * 0.08 + (cutIndex % 2) * 0.04;
  const accent = theme.spotAccent;
  const glowColor = `rgba(${theme.cardGlowRgb}, ${(0.38 + downbeatPulse * 0.34).toFixed(3)})`;
  const cardText = theme.cardText;
  const cardTextRgb = theme.cardTextRgb;

  return (
    <div
      style={{
        position: "absolute",
        left: `${left}%`,
        top: `${top}%`,
        width: cardWidth,
        height: cardHeight,
        transform: `translate(-50%, -50%) perspective(1200px) scale(${(scale + beatPulse * 0.025).toFixed(4)}) rotateY(${rotY}deg) rotateZ(${(rotZ + Math.sin(t * 2.1) * 0.8).toFixed(2)}deg)`,
        opacity,
        borderRadius: 30,
        background: `linear-gradient(145deg, ${theme.cardFrom} 0%, ${theme.cardTo} 100%)`,
        border: `1.5px solid rgba(${cardTextRgb},${(0.14 + downbeatPulse * 0.22).toFixed(3)})`,
        boxShadow: `0 36px 90px rgba(0,0,0,0.72), 0 0 ${48 + bass * 44}px ${glowColor}`,
        padding: 30,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        backdropFilter: "blur(18px)",
        zIndex: 2,
      }}
    >
      {/* Animated top shimmer sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(115deg, transparent 25%, rgba(${cardTextRgb},${(0.05 + beatPulse * 0.06).toFixed(3)}) 48%, transparent 72%)`,
          transform: `translateX(${((t * 140) % 240) - 120}%)`,
          pointerEvents: "none",
        }}
      />

      {/* Header bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill={accent}>
            <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5zm4.8 15.1c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.2-.8-.5-.1-.4.2-.7.5-.8 4-.9 7.5-.5 10.3 1.2.3.2.4.6.2.9zm1.3-2.9c-.2.4-.7.5-1.1.3-2.9-1.8-7.2-2.3-10.6-1.3-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 3.9-1.2 8.7-.6 12 1.4.3.2.4.7.2 1.1zm.1-3c-3.4-2-9.1-2.2-12.4-1.2-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.8-1.1 10-.9 13.9 1.4.5.3.6.9.4 1.3-.3.4-.9.6-1.3.3z" />
          </svg>
          <div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 12, letterSpacing: "0.18em", color: `rgba(${cardTextRgb},0.58)`, textTransform: "uppercase" }}>
              PLAYING FROM ALBUM
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 17, fontWeight: 800, color: cardText, letterSpacing: "0.02em" }}>
              {album}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            background: `rgba(${cardTextRgb},0.08)`,
            border: `1px solid rgba(${cardTextRgb},0.12)`,
            fontFamily: MONO_FONT,
            fontSize: 12,
            color: accent,
            letterSpacing: "0.12em",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 ${10 + beatPulse * 10}px ${accent}`,
            }}
          />
          LIVE · {Math.round(bpm)} BPM
        </div>
      </div>

      {/* Main row: cover + embedded official B-roll viewport */}
      <div style={{ display: "flex", gap: 24, alignItems: "stretch", flex: 1, marginTop: 18, marginBottom: 18, zIndex: 2, minHeight: 0 }}>
        {/* Cover & track info */}
        <div style={{ width: isSplit ? 360 : 300, display: "flex", flexDirection: "column", justifyContent: "space-between", flexShrink: 0 }}>
          <div
            style={{
              position: "relative",
              width: isSplit ? 250 : 230,
              height: isSplit ? 250 : 230,
              borderRadius: 18,
              overflow: "hidden",
              boxShadow: `0 20px 44px rgba(0,0,0,0.65), 0 0 ${24 + bass * 28}px ${glowColor}`,
              transform: `scale(${1 + beatPulse * 0.04}) rotate(${(cutIndex % 2 === 0 ? 1 : -1) * downbeatPulse * 2.2}deg)`,
            }}
          >
            <Img src={staticFile(coverFile)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
                {title}
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: accent,
                  transform: `scale(${1 + downbeatPulse * 0.35})`,
                }}
              >
                ♥
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  background: `rgba(${cardTextRgb},0.68)`,
                  color: "#0A0A0C",
                  fontFamily: DISPLAY_FONT,
                  fontSize: 12,
                  fontWeight: 900,
                }}
              >
                E
              </span>
              <span style={{ fontFamily: DISPLAY_FONT, fontSize: 20, fontWeight: 600, color: `rgba(${cardTextRgb},0.78)` }}>
                {artist}
              </span>
            </div>
          </div>
        </div>

        {/* Embedded B-roll viewport inside Spotify interface */}
        <div
          style={{
            position: "relative",
            flex: 1,
            borderRadius: 20,
            overflow: "hidden",
            border: `1.5px solid rgba(${cardTextRgb},${(0.14 + beatPulse * 0.2).toFixed(3)})`,
            background: theme.base,
            boxShadow: "inset 0 0 40px rgba(0,0,0,0.8)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transform: `scale(${clipZoom.toFixed(4)}) translate3d(${((cutIndex % 3) - 1) * 10}px, ${Math.sin(t * 3.1) * 5}px, 0)`,
              filter: `contrast(${(1.18 + beatPulse * 0.14).toFixed(2)}) saturate(${(1.22 + bass * 0.25).toFixed(2)})`,
            }}
          >
            <Sequence key={`ui-${clipKey}`} from={clipStartFrame} layout="none">
              <OffthreadVideo
                src={staticFile(brollClip)}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              background: theme.overlayCss,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 14,
              left: 16,
              padding: "5px 12px",
              borderRadius: 999,
              background: "rgba(0,0,0,0.62)",
              fontFamily: MONO_FONT,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: cardText,
            }}
          >
            OFFICIAL MV · CUT #{String((cutIndex % clipCount) + 1).padStart(2, "0")}
          </div>

          {/* Mini synced Spotify lyric ticker during UI breather scenes */}
          {isUiHero && activeTicker && (
            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                bottom: 18,
                padding: "12px 18px",
                borderRadius: 16,
                background: theme.tickerBg,
                border: `1px solid rgba(${theme.tickerBorderRgb},0.18)`,
                display: "flex",
                flexWrap: "wrap",
                gap: "4px 10px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {activeTicker.words.map((w, idx) => {
                const isActive = t >= w.start && t <= w.end + 0.08;
                const isDone = t > w.end + 0.08;
                return (
                  <span
                    key={`${activeTicker.id}-${idx}`}
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 27,
                      lineHeight: 1.12,
                      fontWeight: 900,
                      letterSpacing: "0.01em",
                      color: isActive ? accent : isDone ? cardText : `rgba(${cardTextRgb},0.34)`,
                      transform: `scale(${isActive ? 1.14 : 1})`,
                      textShadow: isActive ? `0 0 22px ${accent}` : "none",
                      display: "inline-block",
                    }}
                  >
                    {w.w}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom controls + real-time progress bar + 24-bar visualizer */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, zIndex: 2 }}>
        {/* Visualizer strip */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 34, gap: 6 }}>
          {Array.from({ length: bars }).map((_, i) => {
            const wave = Math.abs(Math.sin(t * (7.5 + (i % 5) * 1.3) + i * 0.65));
            const h = Math.max(4, Math.min(34, (energy * 24 + bass * 22) * (0.45 + wave * 0.85)));
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: 4,
                  background: i % 3 === 0 ? theme.barA : theme.barB,
                  opacity: 0.72 + beatPulse * 0.28,
                }}
              />
            );
          })}
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: MONO_FONT, fontSize: 13, color: `rgba(${cardTextRgb},0.7)`, width: 42 }}>
            {formatClock(trackTime)}
          </span>
          <div style={{ position: "relative", flex: 1, height: 6, borderRadius: 99, background: `rgba(${cardTextRgb},0.18)` }}>
            <div
              style={{
                width: `${progressPct.toFixed(2)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${theme.progressFrom} 0%, ${theme.progressMid} 45%, ${theme.progressTo} 100%)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${progressPct.toFixed(2)}%`,
                top: "50%",
                width: 14 + beatPulse * 5,
                height: 14 + beatPulse * 5,
                borderRadius: "50%",
                background: cardText,
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 ${12 + beatPulse * 14}px rgba(${cardTextRgb},0.85)`,
              }}
            />
          </div>
          <span style={{ fontFamily: MONO_FONT, fontSize: 13, color: `rgba(${cardTextRgb},0.7)`, width: 42, textAlign: "right" }}>
            {formatClock(audioTotalDuration)}
          </span>
        </div>

        {/* Playback icons */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, paddingTop: 2 }}>
          <span style={{ fontSize: 18, color: accent }}>⇄</span>
          <span style={{ fontSize: 22, color: `rgba(${cardTextRgb},0.82)` }}>⏮</span>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: theme.playBg,
              color: theme.playFg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 900,
              transform: `scale(${1 + beatPulse * 0.14})`,
              boxShadow: `0 0 ${16 + downbeatPulse * 24}px rgba(${cardTextRgb},0.55)`,
            }}
          >
            ⏸
          </div>
          <span style={{ fontSize: 22, color: `rgba(${cardTextRgb},0.82)` }}>⏭</span>
          <span style={{ fontSize: 18, color: `rgba(${cardTextRgb},0.55)` }}>↻</span>
        </div>
      </div>
    </div>
  );
};
