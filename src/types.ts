export interface WordTiming {
  w: string;
  start: number;
  end: number;
}

export interface LyricPhrase {
  id: string;
  kind: "pickup" | "hero1" | "hero1b" | "hero2" | "triple" | "outro" | "ticker";
  label: string;
  start: number;
  end: number;
  words: WordTiming[];
}

export interface EditData {
  title: string;
  artist: string;
  album: string;
  year: string;
  audioFile: string;
  coverFile: string;
  audioTotalDuration: number;
  startSec: number;
  endSec: number;
  duration: number;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  bpm: number;
  maxCutGapSec: number;
  beats: number[];
  downbeats: number[];
  cuts: number[];
  energy: number[];
  bass: number[];
  phrases: LyricPhrase[];
  words: WordTiming[];
  brollClips: string[];
  brollByScene: Record<SceneId, string[]>;
}

export type SceneId =
  | "pickup"
  | "phrase1a"
  | "phrase1b"
  | "ui1"
  | "phrase2a"
  | "ui2"
  | "triple"
  | "outro";
