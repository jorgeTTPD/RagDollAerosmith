export type MotionId = "classic" | "glitch" | "cinema" | "pop" | "whip" | "soft";

export interface Motion {
  id: MotionId;
  version: string;
  name: string;
  description: string;
  drift: number;
  shake: number;
  punch: number;
  rot: number;
  cutSec: number;
  cutShift: number;
  cutZoom: number;
  cutRot: number;
  flash: number;
  bgScan: number;
  bgSat: number;
  bgContrast: number;
}

export const MOTIONS: Record<MotionId, Motion> = {
  classic: {
    id: "classic",
    version: "M0",
    name: "Classic Cut",
    description: "Cámara y cortes originales de la v1.",
    drift: 1,
    shake: 1,
    punch: 1,
    rot: 1,
    cutSec: 0,
    cutShift: 0,
    cutZoom: 0,
    cutRot: 0,
    flash: 1,
    bgScan: 1,
    bgSat: 0,
    bgContrast: 0,
  },
  glitch: {
    id: "glitch",
    version: "M1",
    name: "Glitch Cut",
    description: "Cortes con fallo digital, bandas RGB, scanlines y saltos de señal.",
    drift: 0.55,
    shake: 1.7,
    punch: 1.2,
    rot: 0.35,
    cutSec: 0.18,
    cutShift: 34,
    cutZoom: 0.07,
    cutRot: 0,
    flash: 1.9,
    bgScan: 2.4,
    bgSat: 0.2,
    bgContrast: 0.12,
  },
  cinema: {
    id: "cinema",
    version: "M2",
    name: "Cinema Frame",
    description: "Letterbox panorámico, grano, luz de fuga y cámara lenta con peso.",
    drift: 0.32,
    shake: 0.14,
    punch: 0.45,
    rot: 0.18,
    cutSec: 0.3,
    cutShift: 0,
    cutZoom: 0,
    cutRot: 0,
    flash: 0.35,
    bgScan: 0.4,
    bgSat: -0.28,
    bgContrast: 0.1,
  },
  pop: {
    id: "pop",
    version: "M3",
    name: "Pop Comic",
    description: "Marco de cómic, trama de puntos, explosiones y rebotes en cada corte.",
    drift: 0.85,
    shake: 0.55,
    punch: 1.75,
    rot: 1.9,
    cutSec: 0.26,
    cutShift: 0,
    cutZoom: 0.12,
    cutRot: 4,
    flash: 1.5,
    bgScan: 0.5,
    bgSat: 0.45,
    bgContrast: 0.15,
  },
  whip: {
    id: "whip",
    version: "M4",
    name: "Whip Kinetic",
    description: "Latigazos de cámara laterales, estelas de velocidad y marco visor.",
    drift: 1.25,
    shake: 1.15,
    punch: 1.4,
    rot: 1.5,
    cutSec: 0.24,
    cutShift: 760,
    cutZoom: 0.14,
    cutRot: 3.2,
    flash: 1.25,
    bgScan: 1.2,
    bgSat: 0.12,
    bgContrast: 0.08,
  },
  soft: {
    id: "soft",
    version: "M5",
    name: "Soft Motion",
    description: "Transiciones sedosas, zoom lento, destellos tenues y marco fino redondeado.",
    drift: 0.5,
    shake: 0.12,
    punch: 0.42,
    rot: 0.22,
    cutSec: 0.55,
    cutShift: 0,
    cutZoom: 0.032,
    cutRot: 0.5,
    flash: 0.55,
    bgScan: 0.45,
    bgSat: -0.08,
    bgContrast: 0.04,
  },
};

export const MOTION_LIST: Motion[] = Object.values(MOTIONS);
