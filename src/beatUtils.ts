import type { SceneId } from "./types";

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const easeOutExpo = (t: number): number => {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};

export const easeOutBack = (t: number): number => {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export function findLastIndex(times: number[], t: number): number {
  let lo = 0;
  let hi = times.length - 1;
  let ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (times[mid] <= t) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

export function getPulse(times: number[], t: number, decaySec = 0.22): number {
  if (!times.length) return 0;
  const idx = findLastIndex(times, t);
  const dt = t - times[idx];
  if (dt < 0 || dt > decaySec * 2.5) return 0;
  return Math.exp(-dt / decaySec);
}

export function getSceneAt(t: number): { id: SceneId; progress: number; start: number; end: number } {
  const scenes: Array<{ id: SceneId; start: number; end: number }> = [
    { id: "pickup", start: 0.0, end: 0.5 },
    { id: "phrase1a", start: 0.5, end: 2.3 },
    { id: "phrase1b", start: 2.3, end: 5.0 },
    { id: "ui1", start: 5.0, end: 9.88 },
    { id: "phrase2a", start: 9.88, end: 12.6 },
    { id: "ui2", start: 12.6, end: 15.94 },
    { id: "triple", start: 15.94, end: 19.58 },
    { id: "outro", start: 19.58, end: 22.465 },
  ];
  for (const s of scenes) {
    if (t >= s.start && t < s.end) {
      return { ...s, progress: clamp01((t - s.start) / (s.end - s.start)) };
    }
  }
  const last = scenes[scenes.length - 1];
  return { ...last, progress: 1 };
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export const DISPLAY_FONT =
  '"Fira Sans", "Noto Sans", "Liberation Sans", "DejaVu Sans", "Arial Black", Impact, sans-serif';
export const MONO_FONT =
  '"JetBrainsMono Nerd Font Mono", "FiraCode Nerd Font Mono", "Liberation Mono", "DejaVu Sans Mono", monospace';
