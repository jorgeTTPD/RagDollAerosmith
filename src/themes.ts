export type ThemeId = "gold" | "crimson" | "violet" | "mono" | "cobalt";

export interface Theme {
  id: ThemeId;
  version: string;
  name: string;
  // Background stage
  base: string;
  baseRgb: string;
  nightRgb: string;
  glowA: string;
  glowB: string;
  curtainCss: string;
  scanRgb: string;
  borderRgb: string;
  bgFilter: string;
  bgOpacity: number;
  energyOpacity: number;
  // Kinetic lyrics
  text: string;
  textRgb: string;
  active: string;
  keyPast: string;
  normalPast: string;
  hollowStroke: string;
  hollowGlowRgb: string;
  activeGlowRgb: string;
  keyGlowRgb: string;
  rgbSplitA: string;
  rgbSplitB: string;
  italic: boolean;
  tracking: string;
  // Spotify player
  spotAccent: string;
  spotAccent2: string;
  cardFrom: string;
  cardTo: string;
  cardBorderRgb: string;
  cardText: string;
  cardTextRgb: string;
  cardGlowRgb: string;
  overlayCss: string;
  tickerBg: string;
  tickerBorderRgb: string;
  barA: string;
  barB: string;
  progressFrom: string;
  progressMid: string;
  progressTo: string;
  playBg: string;
  playFg: string;
  // Flashes
  flashWhite: string;
  flashColor: string;
  tripleHighlightRgb: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  gold: {
    id: "gold",
    version: "v1",
    name: "Gold Original",
    base: "#080808",
    baseRgb: "8, 8, 8",
    nightRgb: "43, 13, 20",
    glowA: "229, 40, 59",
    glowB: "245, 199, 26",
    curtainCss:
      "repeating-linear-gradient(90deg, rgba(201,29,46,0.2) 0px, rgba(43,13,20,0.06) 44px, rgba(0,0,0,0.42) 96px, rgba(201,29,46,0.16) 140px)",
    scanRgb: "255, 245, 228",
    borderRgb: "245, 199, 26",
    bgFilter: "grayscale(0.3) contrast(1.3) saturate(1.25) brightness(0.95) blur(14px)",
    bgOpacity: 0.22,
    energyOpacity: 0.1,
    text: "#FFF5E4",
    textRgb: "255, 245, 228",
    active: "#FFD83B",
    keyPast: "#E5283B",
    normalPast: "#FFF5E4",
    hollowStroke: "#FFD83B",
    hollowGlowRgb: "245, 199, 26",
    activeGlowRgb: "245, 199, 26",
    keyGlowRgb: "229, 40, 59",
    rgbSplitA: "rgba(229,40,59,0.9)",
    rgbSplitB: "rgba(245,199,26,0.85)",
    italic: false,
    tracking: "-0.03em",
    spotAccent: "#F5C71A",
    spotAccent2: "#FFD83B",
    cardFrom: "rgba(24, 14, 18, 0.95)",
    cardTo: "rgba(10, 8, 10, 0.97)",
    cardBorderRgb: "255, 245, 228",
    cardText: "#FFF5E4",
    cardTextRgb: "255, 245, 228",
    cardGlowRgb: "229, 40, 59",
    overlayCss: "linear-gradient(180deg, rgba(201,29,46,0.12) 0%, rgba(8,8,8,0.6) 100%)",
    tickerBg: "rgba(16, 10, 12, 0.84)",
    tickerBorderRgb: "255, 245, 228",
    barA: "#F5C71A",
    barB: "#C81E2B",
    progressFrom: "#C91D2E",
    progressMid: "#E5283B",
    progressTo: "#F5C71A",
    playBg: "#FFF5E4",
    playFg: "#0A0A0D",
    flashWhite: "255, 245, 228",
    flashColor: "229, 40, 59",
    tripleHighlightRgb: "255, 216, 59",
  },
  crimson: {
    id: "crimson",
    version: "v2",
    name: "Crimson Editorial",
    base: "#070506",
    baseRgb: "7, 5, 6",
    nightRgb: "26, 7, 10",
    glowA: "229, 40, 59",
    glowB: "255, 120, 130",
    curtainCss:
      "repeating-linear-gradient(90deg, rgba(201,29,46,0.2) 0px, rgba(43,13,20,0.06) 44px, rgba(0,0,0,0.42) 96px, rgba(201,29,46,0.16) 140px)",
    scanRgb: "255, 243, 230",
    borderRgb: "255, 56, 72",
    bgFilter: "grayscale(0.35) contrast(1.3) saturate(1.15) brightness(0.9) blur(14px)",
    bgOpacity: 0.2,
    energyOpacity: 0.1,
    text: "#FFF3E6",
    textRgb: "255, 243, 230",
    active: "#FFFFFF",
    keyPast: "#E5283B",
    normalPast: "#FFF3E6",
    hollowStroke: "#FF2E43",
    hollowGlowRgb: "229, 40, 59",
    activeGlowRgb: "229, 40, 59",
    keyGlowRgb: "229, 40, 59",
    rgbSplitA: "rgba(229,40,59,0.95)",
    rgbSplitB: "rgba(255,255,255,0.75)",
    italic: false,
    tracking: "-0.03em",
    spotAccent: "#FF3B4F",
    spotAccent2: "#E5283B",
    cardFrom: "rgba(26, 12, 15, 0.95)",
    cardTo: "rgba(10, 7, 9, 0.97)",
    cardBorderRgb: "255, 243, 230",
    cardText: "#FFF3E6",
    cardTextRgb: "255, 243, 230",
    cardGlowRgb: "229, 40, 59",
    overlayCss: "linear-gradient(180deg, rgba(201,29,46,0.14) 0%, rgba(7,5,6,0.62) 100%)",
    tickerBg: "rgba(20, 8, 10, 0.84)",
    tickerBorderRgb: "255, 243, 230",
    barA: "#FF3B4F",
    barB: "#8C1220",
    progressFrom: "#7A0F1C",
    progressMid: "#E5283B",
    progressTo: "#FF8A95",
    playBg: "#FFF3E6",
    playFg: "#0A0708",
    flashWhite: "255, 243, 230",
    flashColor: "229, 40, 59",
    tripleHighlightRgb: "255, 255, 255",
  },
  violet: {
    id: "violet",
    version: "v3",
    name: "Violet Neon",
    base: "#06050B",
    baseRgb: "6, 5, 11",
    nightRgb: "18, 10, 38",
    glowA: "139, 92, 246",
    glowB: "255, 79, 216",
    curtainCss:
      "repeating-linear-gradient(90deg, rgba(124,58,237,0.22) 0px, rgba(30,15,60,0.08) 44px, rgba(0,0,0,0.42) 96px, rgba(255,79,216,0.12) 140px)",
    scanRgb: "243, 238, 255",
    borderRgb: "167, 139, 250",
    bgFilter: "grayscale(0.15) contrast(1.25) saturate(1.45) hue-rotate(-8deg) brightness(0.92) blur(14px)",
    bgOpacity: 0.24,
    energyOpacity: 0.12,
    text: "#F3EEFF",
    textRgb: "243, 238, 255",
    active: "#FF4FD8",
    keyPast: "#9B7BFF",
    normalPast: "#F3EEFF",
    hollowStroke: "#5EE7FF",
    hollowGlowRgb: "94, 231, 255",
    activeGlowRgb: "255, 79, 216",
    keyGlowRgb: "139, 92, 246",
    rgbSplitA: "rgba(94,231,255,0.9)",
    rgbSplitB: "rgba(255,79,216,0.9)",
    italic: true,
    tracking: "-0.02em",
    spotAccent: "#B388FF",
    spotAccent2: "#5EE7FF",
    cardFrom: "rgba(20, 14, 38, 0.95)",
    cardTo: "rgba(8, 6, 16, 0.97)",
    cardBorderRgb: "237, 231, 255",
    cardText: "#F3EEFF",
    cardTextRgb: "243, 238, 255",
    cardGlowRgb: "139, 92, 246",
    overlayCss: "linear-gradient(180deg, rgba(139,92,246,0.16) 0%, rgba(6,5,11,0.62) 100%)",
    tickerBg: "rgba(14, 9, 30, 0.84)",
    tickerBorderRgb: "237, 231, 255",
    barA: "#FF4FD8",
    barB: "#6D4AE0",
    progressFrom: "#6D4AE0",
    progressMid: "#8B5CF6",
    progressTo: "#5EE7FF",
    playBg: "#F3EEFF",
    playFg: "#0A0814",
    flashWhite: "240, 236, 255",
    flashColor: "139, 92, 246",
    tripleHighlightRgb: "94, 231, 255",
  },
  mono: {
    id: "mono",
    version: "v4",
    name: "Mono & Blood",
    base: "#060606",
    baseRgb: "6, 6, 6",
    nightRgb: "20, 20, 22",
    glowA: "200, 200, 205",
    glowB: "229, 40, 59",
    curtainCss:
      "repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(30,30,32,0.06) 44px, rgba(0,0,0,0.45) 96px, rgba(255,255,255,0.08) 140px)",
    scanRgb: "245, 245, 245",
    borderRgb: "245, 245, 245",
    bgFilter: "grayscale(1) contrast(1.45) brightness(0.78) blur(14px)",
    bgOpacity: 0.18,
    energyOpacity: 0.08,
    text: "#F5F5F5",
    textRgb: "245, 245, 245",
    active: "#FF2D46",
    keyPast: "#F5F5F5",
    normalPast: "rgba(245,245,245,0.62)",
    hollowStroke: "#FFFFFF",
    hollowGlowRgb: "255, 255, 255",
    activeGlowRgb: "255, 45, 70",
    keyGlowRgb: "255, 255, 255",
    rgbSplitA: "rgba(255,45,70,0.9)",
    rgbSplitB: "rgba(255,255,255,0.8)",
    italic: false,
    tracking: "-0.04em",
    spotAccent: "#FFFFFF",
    spotAccent2: "#FF2D46",
    cardFrom: "rgba(22, 22, 24, 0.96)",
    cardTo: "rgba(8, 8, 9, 0.98)",
    cardBorderRgb: "245, 245, 245",
    cardText: "#F5F5F5",
    cardTextRgb: "245, 245, 245",
    cardGlowRgb: "255, 45, 70",
    overlayCss: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(6,6,6,0.66) 100%)",
    tickerBg: "rgba(12, 12, 13, 0.86)",
    tickerBorderRgb: "245, 245, 245",
    barA: "#F5F5F5",
    barB: "#FF2D46",
    progressFrom: "#6B6B70",
    progressMid: "#F5F5F5",
    progressTo: "#FF2D46",
    playBg: "#F5F5F5",
    playFg: "#0A0A0A",
    flashWhite: "255, 255, 255",
    flashColor: "255, 45, 70",
    tripleHighlightRgb: "255, 255, 255",
  },
  cobalt: {
    id: "cobalt",
    version: "v5",
    name: "Cobalt Stage",
    base: "#05070D",
    baseRgb: "5, 7, 13",
    nightRgb: "10, 20, 44",
    glowA: "59, 130, 246",
    glowB: "125, 211, 252",
    curtainCss:
      "repeating-linear-gradient(90deg, rgba(59,130,246,0.2) 0px, rgba(10,20,44,0.08) 44px, rgba(0,0,0,0.44) 96px, rgba(125,211,252,0.1) 140px)",
    scanRgb: "240, 247, 255",
    borderRgb: "96, 165, 250",
    bgFilter: "grayscale(0.2) contrast(1.25) saturate(1.3) hue-rotate(12deg) brightness(0.9) blur(14px)",
    bgOpacity: 0.22,
    energyOpacity: 0.11,
    text: "#F0F7FF",
    textRgb: "240, 247, 255",
    active: "#7DD3FC",
    keyPast: "#60A5FA",
    normalPast: "#F0F7FF",
    hollowStroke: "#FFFFFF",
    hollowGlowRgb: "125, 211, 252",
    activeGlowRgb: "125, 211, 252",
    keyGlowRgb: "59, 130, 246",
    rgbSplitA: "rgba(59,130,246,0.95)",
    rgbSplitB: "rgba(125,211,252,0.85)",
    italic: false,
    tracking: "-0.025em",
    spotAccent: "#60A5FA",
    spotAccent2: "#38BDF8",
    cardFrom: "rgba(12, 20, 38, 0.95)",
    cardTo: "rgba(6, 9, 18, 0.97)",
    cardBorderRgb: "224, 242, 254",
    cardText: "#F0F7FF",
    cardTextRgb: "240, 247, 255",
    cardGlowRgb: "59, 130, 246",
    overlayCss: "linear-gradient(180deg, rgba(59,130,246,0.16) 0%, rgba(5,7,13,0.62) 100%)",
    tickerBg: "rgba(9, 14, 28, 0.85)",
    tickerBorderRgb: "224, 242, 254",
    barA: "#7DD3FC",
    barB: "#2563EB",
    progressFrom: "#1D4ED8",
    progressMid: "#3B82F6",
    progressTo: "#7DD3FC",
    playBg: "#F0F7FF",
    playFg: "#060A14",
    flashWhite: "224, 242, 254",
    flashColor: "59, 130, 246",
    tripleHighlightRgb: "125, 211, 252",
  },
};

export const THEME_LIST: Theme[] = Object.values(THEMES);
