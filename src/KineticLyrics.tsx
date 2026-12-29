import React from "react";
import { AbsoluteFill } from "remotion";
import { DISPLAY_FONT, easeOutBack, easeOutExpo, getPulse } from "./beatUtils";
import type { LyricPhrase } from "./types";

interface KineticLyricsProps {
  t: number;
  phrases: LyricPhrase[];
}

const PALETTE = {
  crimson: "#C91D2E",
  crimsonBright: "#E5283B",
  gold: "#F5C71A",
  goldBright: "#FFD83B",
  cream: "#FFF5E4",
};

const KEY_WORDS: Record<string, Set<string>> = {
  hero1: new Set(["RAG", "DOLL", "MOVIE"]),
  hero1b: new Set(["HOT", "TRAMP", "CUTIE"]),
  hero2: new Set(["HOT", "TIME", "EASY"]),
  outro: new Set(["BEFORE?"]),
};

function wordSize(kind: string, w: string): number {
  switch (kind) {
    case "hero1":
      if (w === "RAG" || w === "DOLL") return 170;
      if (w === "MOVIE") return 120;
      return 94;
    case "hero1b":
      if (w === "HOT" || w === "TRAMP") return 140;
      if (w === "CUTIE") return 104;
      return 72;
    case "hero2":
      if (w === "HOT" || w === "TIME") return 160;
      if (w === "EASY") return 104;
      return 68;
    case "outro":
      if (w === "BEFORE?") return 190;
      return 124;
    default:
      return 110;
  }
}

export const KineticLyrics: React.FC<KineticLyricsProps> = ({ t, phrases }) => {
  const pickup = phrases.find((p) => p.kind === "pickup");
  const hero = phrases.find(
    (p) => (p.kind === "hero1" || p.kind === "hero1b" || p.kind === "hero2") && t >= p.start && t <= p.end
  );
  const triple = phrases.find((p) => p.kind === "triple" && t >= p.start && t <= p.end);
  const outro = phrases.find((p) => p.kind === "outro" && t >= p.start && t <= p.end);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 10 }}>
      {pickup && t >= pickup.start && t < pickup.end && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 200,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: PALETTE.goldBright,
              WebkitTextStroke: "5px rgba(8,8,8,0.55)",
              transform: `scale(${0.72 + easeOutBack(t / 0.22) * 0.34}) rotate(-3deg)`,
              textShadow: "0 0 60px rgba(229,40,59,0.85), 0 18px 44px rgba(0,0,0,0.8)",
              opacity: t > 0.42 ? Math.max(0, 1 - (t - 0.42) / 0.08) : 1,
            }}
          >
            AEROSMITH
          </div>
        </AbsoluteFill>
      )}

      {hero && <HeroPhraseBlock phrase={hero} t={t} beatPulse={0} />}

      {triple && <TripleClimax phrase={triple} t={t} />}

      {outro && <HeroPhraseBlock phrase={outro} t={t} beatPulse={0} />}
    </AbsoluteFill>
  );
};

interface HeroBlockProps {
  phrase: LyricPhrase;
  t: number;
  beatPulse: number;
}

const HeroPhraseBlock: React.FC<HeroBlockProps> = ({ phrase, t }) => {
  const isRightAligned = phrase.kind === "hero1";
  const isLeftAligned = phrase.kind === "hero1b";
  const isDiagonal = phrase.kind === "hero2";
  const isOutro = phrase.kind === "outro";
  const outroFade = isOutro ? Math.max(0, 1 - (t - 21.0) / 0.3) : 1;
  const outroBlur = isOutro && t > 21.0 ? Math.min(16, (t - 21.0) * 48) : 0;

  const containerStyle: React.CSSProperties = {
    position: "absolute",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: isDiagonal ? "6px 14px" : isRightAligned || isLeftAligned ? "8px 18px" : "10px 24px",
    opacity: outroFade,
    filter: outroBlur > 0 ? `blur(${outroBlur.toFixed(1)}px)` : "none",
    transformOrigin: "50% 50%",
  };

  if (isRightAligned) {
    containerStyle.right = 170;
    containerStyle.top = "49%";
    containerStyle.width = 1040;
    containerStyle.justifyContent = "flex-end";
    containerStyle.textAlign = "right";
    containerStyle.transform = `translateY(-50%) rotate(-2deg)`;
  } else if (isLeftAligned) {
    containerStyle.left = 170;
    containerStyle.top = "50%";
    containerStyle.width = 1040;
    containerStyle.justifyContent = "flex-start";
    containerStyle.textAlign = "left";
    containerStyle.transform = `translateY(-50%) rotate(2deg)`;
  } else if (isDiagonal) {
    containerStyle.left = "40%";
    containerStyle.top = "37%";
    containerStyle.maxWidth = 1000;
    containerStyle.justifyContent = "center";
    containerStyle.transform = `translate(-50%, -50%) rotate(-4.5deg)`;
  } else if (isOutro) {
    containerStyle.left = "50%";
    containerStyle.top = "38%";
    containerStyle.maxWidth = 1560;
    containerStyle.justifyContent = "center";
    const zoom = t > 21.0 ? 1 + (t - 21.0) * 0.9 : 1;
    containerStyle.transform = `translate(-50%, -50%) rotate(-1.5deg) scale(${zoom.toFixed(3)})`;
  }

  const keyWords = KEY_WORDS[phrase.kind] ?? new Set<string>();

  return (
    <div style={containerStyle}>
      {phrase.words.map((word, idx) => {
        const entered = t >= word.start - 0.03;
        if (!entered) {
          return (
            <span
              key={`${phrase.id}-${idx}-${word.w}`}
              style={{
                display: "inline-block",
                fontFamily: DISPLAY_FONT,
                fontSize: wordSize(phrase.kind, word.w),
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                visibility: "hidden",
              }}
            >
              {word.w}
            </span>
          );
        }

        const age = Math.max(0, t - word.start);
        const pop = easeOutBack(age / 0.16);
        const settle = easeOutExpo(age / 0.25);
        const isCurrent = t >= word.start - 0.02 && t <= word.end + 0.1;
        const isKeyWord = keyWords.has(word.w);

        const isHollow =
          (phrase.kind === "hero2" && (word.w === "TIME" || word.w === "HOT") && isCurrent) ||
          (phrase.kind === "outro" && word.w === "BEFORE?");
        const rgbSplit = phrase.kind === "hero2" && isCurrent && isKeyWord;

        const jitterX = rgbSplit ? Math.sin(t * 95 + idx) * 8 : 0;
        const jitterY = rgbSplit ? Math.cos(t * 82 + idx) * 5 : 0;

        const fontSize = wordSize(phrase.kind, word.w);

        const fillColor = isHollow
          ? "transparent"
          : isCurrent
          ? PALETTE.goldBright
          : isKeyWord
          ? PALETTE.crimsonBright
          : PALETTE.cream;

        const stroke = isHollow
          ? `5px ${phrase.kind === "outro" ? PALETTE.gold : PALETTE.goldBright}`
          : isCurrent
          ? "3px rgba(8,8,8,0.6)"
          : "2px rgba(8,8,8,0.45)";

        const shadow = rgbSplit
          ? "-7px 0 0 rgba(229,40,59,0.9), 7px 0 0 rgba(245,199,26,0.85), 0 18px 40px rgba(0,0,0,0.75)"
          : isHollow
          ? phrase.kind === "outro"
            ? "0 0 44px rgba(245,199,26,0.55), 0 14px 36px rgba(0,0,0,0.72)"
            : "-5px 0 0 rgba(229,40,59,0.55), 0 0 34px rgba(245,199,26,0.55), 0 14px 36px rgba(0,0,0,0.7)"
          : isCurrent
          ? "0 0 38px rgba(245,199,26,0.65), 0 14px 36px rgba(0,0,0,0.72)"
          : isKeyWord
          ? "0 0 26px rgba(229,40,59,0.35), 0 12px 28px rgba(0,0,0,0.68)"
          : "0 12px 28px rgba(0,0,0,0.68)";

        const floatY = Math.sin(t * 5.2 + idx * 0.9) * 5;

        return (
          <span
            key={`${phrase.id}-${idx}-${word.w}`}
            style={{
              display: "inline-block",
              fontFamily: DISPLAY_FONT,
              fontSize,
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              color: fillColor,
              WebkitTextStroke: stroke,
              textShadow: shadow,
              textTransform: "uppercase",
              transform: `translate3d(${jitterX.toFixed(1)}px, ${((1 - settle) * 34 + jitterY + floatY).toFixed(1)}px, 0) scale(${((isCurrent ? 1.09 : 0.98) * (0.7 + pop * 0.3)).toFixed(3)})`,
            }}
          >
            {word.w}
          </span>
        );
      })}
    </div>
  );
};

interface TripleProps {
  phrase: LyricPhrase;
  t: number;
}

const TripleClimax: React.FC<TripleProps> = ({ phrase, t }) => {
  const rag = phrase.words[0];
  const doll = phrase.words[1];
  const repStarts = [phrase.words[2].start, phrase.words[7].start, phrase.words[12].start];
  const flash = getPulse(repStarts, t, 0.22);
  const headerAge = Math.max(0, t - rag.start);
  const headerPop = easeOutBack(headerAge / 0.2);
  const rowTops = [35, 51, 67];
  const rowSizes = [98, 106, 116];

  return (
    <AbsoluteFill>
      {/* Header: RAG DOLL */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "11%",
          display: "flex",
          gap: "0.22em",
          alignItems: "baseline",
          fontFamily: DISPLAY_FONT,
          fontWeight: 900,
          fontSize: 176,
          lineHeight: 0.92,
          letterSpacing: "-0.035em",
          textTransform: "uppercase",
          transform: `translate(-50%, 0) rotate(-2deg) scale(${(0.72 + headerPop * 0.28 + flash * 0.05).toFixed(3)})`,
          opacity: t >= rag.start ? 1 : 0,
          textShadow: `0 0 ${36 + flash * 30}px rgba(229,40,59,${(0.5 + flash * 0.35).toFixed(3)}), 0 16px 40px rgba(0,0,0,0.78)`,
        }}
      >
        <span
          style={{
            display: "inline-block",
            color: t <= rag.end + 0.1 ? PALETTE.goldBright : PALETTE.gold,
            WebkitTextStroke: "3px rgba(8,8,8,0.55)",
            transform: `translateY(${(Math.sin(t * 5 + 0.2) * 5).toFixed(1)}px) scale(${(t >= rag.start - 0.02 && t <= rag.end + 0.1 ? 1.08 : 1).toFixed(3)})`,
          }}
        >
          {rag.w}
        </span>
        <span
          style={{
            display: "inline-block",
            color: PALETTE.crimsonBright,
            WebkitTextStroke: "3px rgba(8,8,8,0.55)",
            transform: `translateY(${(Math.sin(t * 5 + 1.1) * 5).toFixed(1)}px) scale(${(t >= doll.start - 0.02 && t <= doll.end + 0.1 ? 1.08 : 1).toFixed(3)})`,
          }}
        >
          {doll.w}
        </span>
      </div>

      {/* Three stacked "BABY, WON'T YOU DO ME" rows */}
      {[0, 1, 2].map((rep) => {
        const repStart = repStarts[rep];
        if (t < repStart - 0.02) return null;
        const repWords = phrase.words.slice(2 + rep * 5, 2 + (rep + 1) * 5);
        const age = Math.max(0, t - repStart);
        const pop = easeOutBack(age / 0.18);
        const isLatest = rep === 2 || t < repStarts[rep + 1];
        const rowScale = isLatest ? 1 + flash * 0.05 + 0.015 * Math.sin(t * 7) : 0.94;
        const rowOpacity = isLatest ? 1 : 0.74;

        return (
          <div
            key={rep}
            style={{
              position: "absolute",
              left: "50%",
              top: `${rowTops[rep]}%`,
              display: "flex",
              flexWrap: "nowrap",
              alignItems: "center",
              gap: "22px",
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: rowSizes[rep],
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              opacity: rowOpacity,
              transform: `translate(-50%, -50%) rotate(${rep % 2 === 0 ? -1.2 : 1.2}deg) scale(${((0.78 + pop * 0.22) * rowScale).toFixed(3)})`,
              textShadow:
                isLatest
                  ? `0 0 34px rgba(245,199,26,${(0.35 + flash * 0.4).toFixed(3)}), 0 12px 32px rgba(0,0,0,0.75)`
                  : "0 10px 26px rgba(0,0,0,0.7)",
            }}
          >
            {repWords.map((word, idx) => {
              if (t < word.start - 0.03) {
                return (
                  <span key={`${rep}-${idx}-${word.w}`} style={{ display: "inline-block", visibility: "hidden" }}>
                    {word.w}
                  </span>
                );
              }
              const isCurrent = t >= word.start - 0.02 && t <= word.end + 0.08;
              const isMe = word.w === "ME" || word.w === "BABY";
              const fill = isCurrent
                ? PALETTE.goldBright
                : isMe
                ? isLatest
                  ? PALETTE.crimsonBright
                  : "#B8192A"
                : PALETTE.cream;
              const wAge = Math.max(0, t - word.start);
              const wPop = easeOutBack(wAge / 0.14);
              return (
                <span
                  key={`${rep}-${idx}-${word.w}`}
                  style={{
                    display: "inline-block",
                    color: fill,
                    WebkitTextStroke: isCurrent ? "3px rgba(8,8,8,0.6)" : "2px rgba(8,8,8,0.45)",
                    transform: `scale(${((isCurrent ? 1.1 : 1) * (0.72 + wPop * 0.28)).toFixed(3)}) translateY(${(Math.sin(t * 5.4 + rep * 0.8 + idx * 0.5) * 4).toFixed(1)}px)`,
                  }}
                >
                  {word.w}
                </span>
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
