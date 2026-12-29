import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import type { SceneId } from "./types";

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
}

export const BackgroundStage: React.FC<BackgroundStageProps> = ({
  t,
  sceneId,
  beatPulse,
  downbeatPulse,
  cutIndex,
  clipKey,
  clipStartFrame,
  energy,
  bass,
  brollClip,
}) => {
  const isOverdrive = sceneId === "triple";
  const isOutro = sceneId === "outro";

  const sweepA = Math.sin(t * 1.45) * 28;
  const sweepB = Math.cos(t * 1.15 + 1.1) * 32;
  const curtainDrift = Math.sin(t * 0.9) * 18;
  const clipZoom = 1.14 + beatPulse * 0.06 + (cutIndex % 2) * 0.03;
  const clipOffsetX = ((cutIndex % 3) - 1) * 16 + Math.sin(t * 2.2) * 12;

  const primaryAlpha = isOverdrive ? 0.62 : isOutro ? 0.46 : 0.42;
  const primaryHue = `rgba(229, 40, 59, ${(primaryAlpha + beatPulse * 0.08).toFixed(3)})`;
  const secondaryHue = `rgba(245, 199, 26, ${(0.2 + downbeatPulse * 0.12).toFixed(3)})`;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080808", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: isOverdrive ? 0.3 + energy * 0.14 : 0.22 + energy * 0.1,
          filter: "grayscale(0.3) contrast(1.3) saturate(1.25) brightness(0.95) blur(14px)",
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
          background: `radial-gradient(ellipse 80% 65% at ${(50 + Math.sin(t * 1.2) * 10).toFixed(2)}% ${(42 + Math.cos(t * 0.9) * 8).toFixed(2)}%, ${primaryHue} 0%, rgba(43, 13, 20, 0.82) 46%, rgba(8, 8, 8, 0.96) 100%)`,
          mixBlendMode: "screen",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(201,29,46,0.2) 0px, rgba(43,13,20,0.06) 44px, rgba(0,0,0,0.42) 96px, rgba(201,29,46,0.16) 140px)",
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
          background: `linear-gradient(180deg, ${secondaryHue} 0%, rgba(245,199,26,0.0) 75%)`,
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
          background:
            "linear-gradient(180deg, rgba(229,40,59,0.38) 0%, rgba(43,13,20,0) 78%)",
          transform: `rotate(${19 + Math.cos(t * 1.4) * 7}deg)`,
          filter: "blur(40px)",
          opacity: 0.42 + beatPulse * 0.38,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,245,228,0.025) 0px, rgba(255,245,228,0.025) 1px, transparent 1px, transparent 4px)",
          transform: `translateY(${(t * 90) % 4}px)`,
          opacity: 0.45,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          border: `${2 + downbeatPulse * 14}px solid rgba(245, 199, 26, ${(downbeatPulse * 0.42).toFixed(3)})`,
          boxShadow: `inset 0 0 ${110 + bass * 90}px rgba(0,0,0,0.88)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
