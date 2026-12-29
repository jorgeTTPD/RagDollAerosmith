import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BackgroundStage } from "./BackgroundStage";
import { CameraRig } from "./CameraRig";
import { FrameOverlay } from "./FrameOverlay";
import { KineticLyrics } from "./KineticLyrics";
import { SpotifyPlayer } from "./SpotifyPlayer";
import { clamp01, findLastIndex, getPulse, getSceneAt } from "./beatUtils";
import editDataJson from "./editData.json";
import type { EditData } from "./types";
import { THEMES } from "./themes";
import type { ThemeId } from "./themes";
import { MOTIONS } from "./motions";
import type { MotionId } from "./motions";

const DATA = editDataJson as EditData;
const TRIPLE_FLASH_TIMES = [16.86, 17.68, 18.68];

export type EditCompositionProps = {
  theme: ThemeId;
  motion: MotionId;
};

export const EditComposition: React.FC<EditCompositionProps> = ({ theme, motion }) => {
  const T = THEMES[theme] ?? THEMES.gold;
  const M = MOTIONS[motion] ?? MOTIONS.classic;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const beatPulse = getPulse(DATA.beats, t, 0.16);
  const downbeatPulse = getPulse(DATA.downbeats, t, 0.28);
  const tripleFlash = getPulse(TRIPLE_FLASH_TIMES, t, 0.22);
  const cutIndex = findLastIndex(DATA.cuts, t);
  const cutAge = t - (DATA.cuts[cutIndex] ?? 0);
  const cutFlash = getPulse(DATA.cuts, t, 0.09);
  const beatIndex = findLastIndex(DATA.beats, t);
  const clipStartFrame = Math.round((DATA.cuts[cutIndex] ?? 0) * fps);
  const energy = DATA.energy[Math.min(frame, DATA.energy.length - 1)] ?? 0;
  const bass = DATA.bass[Math.min(frame, DATA.bass.length - 1)] ?? 0;
  const scene = getSceneAt(t);

  const sceneClips = DATA.brollByScene[scene.id] ?? DATA.brollClips;
  const brollIdx = (cutIndex + Math.floor(scene.start * 11)) % sceneClips.length;
  const brollClip = sceneClips[brollIdx];

  const activeTicker = DATA.phrases.find(
    (p) => p.kind === "ticker" && t >= p.start && t <= p.end
  );

  const startFrom = Math.round(DATA.startSec * fps);
  const endAt = Math.round(DATA.endSec * fps);
  const audioFadeSec = 1.35;
  const videoFadeSec = 1.15;
  const audioVolume = (f: number) => {
    const localT = f / fps;
    const rem = DATA.duration - localT;
    if (rem >= audioFadeSec) return 1;
    const x = clamp01(rem / audioFadeSec);
    return x * x;
  };
  const fadeOutAlpha = Math.pow(
    clamp01((t - (DATA.duration - videoFadeSec)) / videoFadeSec),
    1.7
  );

  return (
    <AbsoluteFill style={{ backgroundColor: T.base }}>
      <Audio
        src={staticFile(DATA.audioFile)}
        startFrom={startFrom}
        endAt={endAt}
        volume={audioVolume}
      />

      <BackgroundStage
        t={t}
        frame={frame}
        sceneId={scene.id}
        beatPulse={beatPulse}
        downbeatPulse={downbeatPulse}
        cutIndex={cutIndex}
        clipKey={cutIndex}
        clipStartFrame={clipStartFrame}
        energy={energy}
        bass={bass}
        brollClip={brollClip}
        theme={T}
        motion={M}
      />

      <CameraRig
        t={t}
        sceneId={scene.id}
        sceneProgress={scene.progress}
        beatPulse={beatPulse}
        downbeatPulse={downbeatPulse}
        bass={bass}
        motion={M}
        cutIndex={cutIndex}
        cutAge={cutAge}
      >
        <SpotifyPlayer
          t={t}
          startSec={DATA.startSec}
          audioTotalDuration={DATA.audioTotalDuration}
          title={DATA.title}
          artist={DATA.artist}
          album={DATA.album}
          coverFile={DATA.coverFile}
          sceneId={scene.id}
          beatPulse={beatPulse}
          downbeatPulse={downbeatPulse}
          cutIndex={cutIndex}
          clipKey={cutIndex}
          clipStartFrame={clipStartFrame}
          energy={energy}
          bass={bass}
          bpm={DATA.bpm}
          clipCount={DATA.brollClips.length}
          brollClip={brollClip}
          activeTicker={activeTicker}
          theme={T}
        />

        <KineticLyrics t={t} phrases={DATA.phrases} theme={T} />
      </CameraRig>

      {/* Subtle beat flash overlay on strong downbeats */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(${T.flashWhite},${(downbeatPulse * 0.12 * M.flash).toFixed(3)}) 0%, rgba(${T.flashColor},${(downbeatPulse * 0.12 * M.flash).toFixed(3)}) 45%, transparent 100%)`,
          mixBlendMode: "screen",
          pointerEvents: "none",
          zIndex: 12,
        }}
      />

      {/* Accent flash on each "baby, won't you do me" repetition */}
      {tripleFlash > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 55%, rgba(${T.tripleHighlightRgb},${(tripleFlash * 0.22 * M.flash).toFixed(3)}) 0%, rgba(${T.flashColor},${(tripleFlash * 0.28 * M.flash).toFixed(3)}) 38%, transparent 78%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 13,
          }}
        />
      )}

      {/* Frame, texture and HUD overlays per motion pack */}
      <FrameOverlay
        t={t}
        frame={frame}
        sceneId={scene.id}
        beatPulse={beatPulse}
        downbeatPulse={downbeatPulse}
        cutIndex={cutIndex}
        cutAge={cutAge}
        theme={T}
        motion={M}
      />

      {/* Hard cut flash for glitch / pop packs */}
      {(M.id === "glitch" || M.id === "pop") && cutFlash > 0.02 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(${T.flashWhite},${(cutFlash * (M.id === "glitch" ? 0.14 : 0.1)).toFixed(3)})`,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 16,
          }}
        />
      )}

      {/* Smooth fade-out to black at ending */}
      {fadeOutAlpha > 0.001 && (
        <AbsoluteFill
          style={{
            backgroundColor: T.base,
            opacity: fadeOutAlpha,
            pointerEvents: "none",
            zIndex: 20,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
