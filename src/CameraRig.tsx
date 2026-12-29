import React from "react";
import { AbsoluteFill } from "remotion";
import type { SceneId } from "./types";
import type { Motion } from "./motions";
import { clamp01, easeOutBack } from "./beatUtils";

interface CameraRigProps {
  t: number;
  sceneId: SceneId;
  sceneProgress: number;
  beatPulse: number;
  downbeatPulse: number;
  bass: number;
  motion: Motion;
  cutIndex: number;
  cutAge: number;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  t,
  sceneId,
  sceneProgress,
  beatPulse,
  downbeatPulse,
  bass,
  motion,
  cutIndex,
  cutAge,
  children,
}) => {
  // Always-moving orbital drift so nothing ever freezes > 0.5s
  const driftX = (Math.sin(t * 1.9) * 14 + Math.cos(t * 3.1) * 6) * motion.drift;
  const driftY = (Math.cos(t * 1.6) * 10 + Math.sin(t * 2.7) * 4) * motion.drift;
  const driftRotZ = Math.sin(t * 1.35) * 0.9 * motion.rot;

  let sceneX = 0;
  let sceneY = 0;
  let sceneScale = 1.02;
  let sceneRotZ = 0;

  switch (sceneId) {
    case "pickup":
      sceneScale = 0.94 + sceneProgress * 0.14;
      sceneY = (1 - sceneProgress) * 34;
      break;
    case "phrase1a":
      sceneScale = 1.03 + sceneProgress * 0.06;
      sceneX = -18 + sceneProgress * 30;
      sceneRotZ = -1.6 + sceneProgress * 1.8;
      break;
    case "phrase1b":
      sceneScale = 1.05 + sceneProgress * 0.05;
      sceneX = 20 - sceneProgress * 36;
      sceneRotZ = 1.4 - sceneProgress * 2.8;
      break;
    case "ui1":
      sceneScale = 1.06 + Math.sin(sceneProgress * Math.PI) * 0.04;
      sceneX = 24 - sceneProgress * 46;
      sceneRotZ = 0.8 - sceneProgress * 1.4;
      break;
    case "phrase2a":
      sceneScale = 1.05 + sceneProgress * 0.07;
      sceneY = 10 - sceneProgress * 24;
      sceneRotZ = 1.5 - sceneProgress * 2.2;
      break;
    case "ui2":
      sceneScale = 1.04 + sceneProgress * 0.07;
      sceneX = -26 + sceneProgress * 52;
      break;
    case "triple":
      sceneScale = 1.06 + sceneProgress * 0.07;
      sceneY = 6 - sceneProgress * 12;
      sceneRotZ = Math.sin(sceneProgress * Math.PI * 3) * 1.8;
      break;
    case "outro":
      sceneScale = 1.04 + Math.pow(sceneProgress, 2.2) * 0.16;
      sceneRotZ = -0.8 + sceneProgress * 1.6;
      break;
  }

  if (motion.id === "soft") {
    sceneX *= 0.45;
    sceneY *= 0.45;
    sceneRotZ *= 0.35;
    sceneScale = 1.02 + (sceneScale - 1.02) * 0.7;
  }

  // Per-beat punch + bass micro-shake
  const heat = (sceneId === "triple" ? 1.35 : 1) * motion.shake;
  const shakeX = (Math.sin(t * 78) * bass * 5.5 + Math.cos(t * 112) * downbeatPulse * 4.5) * heat;
  const shakeY = (Math.cos(t * 69) * bass * 4.5 + Math.sin(t * 97) * downbeatPulse * 3.5) * heat;
  const punchZoom = (beatPulse * 0.028 + downbeatPulse * 0.032) * motion.punch;

  // Cut transitions + motion-specific camera language
  const cutProgress = motion.cutSec > 0 ? clamp01(cutAge / motion.cutSec) : 1;
  const cutEase = 1 - Math.pow(1 - cutProgress, 3);
  const cutRemain = 1 - cutEase;
  const dir = cutIndex % 2 === 0 ? 1 : -1;

  let transX = 0;
  let transY = 0;
  let transScale = 0;
  let transRot = 0;
  let skewX = 0;
  let blurPx = 0;

  if (motion.id === "whip") {
    transX = dir * cutRemain * motion.cutShift;
    transScale = cutRemain * motion.cutZoom;
    transRot = -dir * cutRemain * motion.cutRot;
    skewX = -dir * cutRemain * 12;
    blurPx = cutRemain * 14;
  } else if (motion.id === "glitch") {
    const decay = 1 - clamp01(cutAge / motion.cutSec);
    const skip = Math.sin(cutAge * 147) > 0.25 ? 1 : 0.35;
    transX = Math.sin(cutIndex * 17.3 + t * 190) * motion.cutShift * decay * skip;
    transY = Math.cos(cutIndex * 9.1 + t * 230) * 11 * decay;
    transScale = decay * motion.cutZoom;
    skewX = Math.sin(cutIndex * 4.7 + t * 140) * 8 * decay;
  } else if (motion.id === "pop") {
    const pop = cutProgress >= 1 ? 1 : easeOutBack(cutProgress);
    transScale = (pop - 1) * motion.cutZoom * 2.4;
    transRot = dir * cutRemain * motion.cutRot;
    transY = cutRemain * -16;
  } else if (motion.id === "cinema") {
    transScale = Math.sin(t * 0.35) * 0.012;
  } else if (motion.id === "soft") {
    const smooth = 1 - Math.pow(1 - cutProgress, 2);
    const remain = 1 - smooth;
    transScale = remain * motion.cutZoom + Math.sin(t * 0.4) * 0.006;
    transY = remain * 12;
    transRot = dir * remain * motion.cutRot;
    blurPx = remain * 2.4;
  }

  const finalScale = sceneScale + punchZoom + transScale;
  const finalX = driftX + sceneX + shakeX + transX;
  const finalY = driftY + sceneY + shakeY + transY;
  const finalRotZ = driftRotZ + sceneRotZ + downbeatPulse * 0.65 * Math.sin(t * 4) + transRot;
  const filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined;

  return (
    <AbsoluteFill style={{ overflow: "hidden", zIndex: 5 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${finalX.toFixed(2)}px, ${finalY.toFixed(2)}px, 0) scale(${finalScale.toFixed(4)}) rotateZ(${finalRotZ.toFixed(2)}deg) skewX(${skewX.toFixed(2)}deg)`,
          transformOrigin: "50% 50%",
          filter,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
