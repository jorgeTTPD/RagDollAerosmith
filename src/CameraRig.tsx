import React from "react";
import { AbsoluteFill } from "remotion";
import type { SceneId } from "./types";

interface CameraRigProps {
  t: number;
  sceneId: SceneId;
  sceneProgress: number;
  beatPulse: number;
  downbeatPulse: number;
  bass: number;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  t,
  sceneId,
  sceneProgress,
  beatPulse,
  downbeatPulse,
  bass,
  children,
}) => {
  // Always-moving orbital drift so nothing ever freezes > 0.5s
  const driftX = Math.sin(t * 1.9) * 14 + Math.cos(t * 3.1) * 6;
  const driftY = Math.cos(t * 1.6) * 10 + Math.sin(t * 2.7) * 4;
  const driftRotZ = Math.sin(t * 1.35) * 0.9;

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

  // Per-beat punch + bass micro-shake
  const heat = sceneId === "triple" ? 1.35 : 1;
  const shakeX = (Math.sin(t * 78) * bass * 5.5 + Math.cos(t * 112) * downbeatPulse * 4.5) * heat;
  const shakeY = (Math.cos(t * 69) * bass * 4.5 + Math.sin(t * 97) * downbeatPulse * 3.5) * heat;
  const punchZoom = beatPulse * 0.028 + downbeatPulse * 0.032;

  const finalScale = sceneScale + punchZoom;
  const finalX = driftX + sceneX + shakeX;
  const finalY = driftY + sceneY + shakeY;
  const finalRotZ = driftRotZ + sceneRotZ + downbeatPulse * 0.65 * Math.sin(t * 4);

  return (
    <AbsoluteFill style={{ overflow: "hidden", zIndex: 5 }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${finalX.toFixed(2)}px, ${finalY.toFixed(2)}px, 0) scale(${finalScale.toFixed(4)}) rotateZ(${finalRotZ.toFixed(2)}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
