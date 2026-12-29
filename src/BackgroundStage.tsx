import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import type { SceneId } from "./types";
import type { Theme } from "./themes";
import type { Motion } from "./motions";

interface BackgroundStageProps {
  t: number;
  frame: number;
  sceneId: SceneId;
  beatPulse: number;
  downbeatPulse: number;
  cutIndex: number;
  clipKey: number;
  clipStartFrame: number;
  energy: number;
  bass: number;
  brollClip: string;
  theme: Theme;
  motion: Motion;
}

export const BackgroundStage: React.FC<BackgroundStageProps> = ({
  t,
  frame,
  sceneId,
  beatPulse,
  downbeatPulse,
  cutIndex,
  clipKey,
  clipStartFrame,
  energy,
  bass,
  brollClip,
  theme,
  motion,
}) => {
  const isOverdrive = sceneId === "triple";
  const isOutro = sceneId === "outro";

  const sweepA = Math.sin(t * 1.45) * 28;
  const sweepB = Math.cos(t * 1.15 + 1.1) * 32;
  const curtainDrift = Math.sin(t * 0.9) * 18;
  const clipZoom = 1.14 + beatPulse * 0.06 + (cutIndex % 2) * 0.03;
  const clipOffsetX = ((cutIndex % 3) - 1) * 16 + Math.sin(t * 2.2) * 12;

  const primaryAlpha = isOverdrive ? 0.62 : isOutro ? 0.46 : 0.42;
  const primaryHue = `rgba(${theme.glowA}, ${(primaryAlpha + beatPulse * 0.08).toFixed(3)})`;
  const secondaryHue = `rgba(${theme.glowB}, ${(0.2 + downbeatPulse * 0.12).toFixed(3)})`;
  const clipOpacity = Math.min(
    0.6,
    theme.bgOpacity + energy * theme.energyOpacity + (isOverdrive ? 0.06 : 0)
  );
  const bgFilter =
    motion.id === "classic"
      ? theme.bgFilter
      : `${theme.bgFilter} saturate(${(1 + motion.bgSat).toFixed(2)}) contrast(${(1 + motion.bgContrast).toFixed(2)})`;
  const isGlitch = motion.id === "glitch";
  const isPop = motion.id === "pop";

  return (
    <AbsoluteFill style={{ backgroundColor: theme.base, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: clipOpacity,
          filter: bgFilter,
          transform: `scale(${clipZoom}) translate3d(${clipOffsetX}px, ${Math.cos(t * 1.7) * 10}px, 0)`,
        }}
      >
        <Sequence key={`bg-${clipKey}`} from={clipStartFrame} layout="none">
          <OffthreadVideo
            src={staticFile(brollClip)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Sequence>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 65% at ${(50 + Math.sin(t * 1.2) * 10).toFixed(2)}% ${(42 + Math.cos(t * 0.9) * 8).toFixed(2)}%, ${primaryHue} 0%, rgba(${theme.nightRgb}, 0.82) 46%, rgba(${theme.baseRgb}, 0.96) 100%)`,
          mixBlendMode: "screen",
        }}
      />

      <AbsoluteFill
        style={{
          background: theme.curtainCss,
          transform: `translateX(${curtainDrift}px) scaleX(${1.06 + bass * 0.03})`,
          opacity: 0.45 + downbeatPulse * 0.25,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "-22%",
          left: `${18 + sweepA}%`,
          width: 640,
          height: "150%",
          background: `linear-gradient(180deg, ${secondaryHue} 0%, rgba(${theme.glowB},0) 75%)`,
          transform: `rotate(${-18 + Math.sin(t * 1.7) * 6}deg)`,
          filter: "blur(36px)",
          opacity: 0.45 + beatPulse * 0.35,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "-22%",
          right: `${16 - sweepB}%`,
          width: 580,
          height: "150%",
          background: `linear-gradient(180deg, rgba(${theme.glowA},0.38) 0%, rgba(${theme.nightRgb},0) 78%)`,
          transform: `rotate(${19 + Math.cos(t * 1.4) * 7}deg)`,
          filter: "blur(40px)",
          opacity: 0.42 + beatPulse * 0.38,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(${theme.scanRgb},0.025) 0px, rgba(${theme.scanRgb},0.025) 1px, transparent 1px, transparent 4px)`,
          transform: `translateY(${(t * 90) % 4}px)`,
          opacity: Math.min(1, 0.45 * motion.bgScan),
          pointerEvents: "none",
        }}
      />

      {isGlitch && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.055) 0px, rgba(255,255,255,0.055) 1px, transparent 1px, transparent 3px)",
            transform: `translateY(${(frame % 3) - 1}px)`,
            opacity: 0.65 + downbeatPulse * 0.25,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      )}

      {isPop && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(circle, rgba(${theme.scanRgb},0.14) 1.6px, transparent 2px)`,
            backgroundSize: "20px 20px",
            transform: `rotate(${Math.sin(t * 0.9) * 1.2}deg) scale(1.06)`,
            opacity: 0.22 + beatPulse * 0.1,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          border: `${2 + downbeatPulse * 14}px solid rgba(${theme.borderRgb}, ${(downbeatPulse * 0.42).toFixed(3)})`,
          boxShadow: `inset 0 0 ${110 + bass * 90}px rgba(0,0,0,0.88)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
