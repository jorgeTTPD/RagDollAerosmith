import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
START = 118.178
END = 140.643
FPS = 60
DURATION = END - START
DURATION_FRAMES = round(DURATION * FPS)


def words(spec):
    return [{"w": w, "start": s, "end": e} for (w, s, e) in spec]


def main() -> None:
    beats_raw = json.loads((ROOT / "data" / "beats.json").read_text(encoding="utf-8"))
    tx_raw = json.loads((ROOT / "data" / "transcript.json").read_text(encoding="utf-8"))

    beats = [
        round(t - START, 4)
        for t in beats_raw["beats"]
        if START - 0.01 <= t <= END + 0.01
    ]
    downbeats = [
        round(t - START, 4)
        for t in beats_raw["downbeats"]
        if START - 0.01 <= t <= END + 0.01
    ]
    cuts = [
        round(t - START, 4)
        for t in beats_raw["cuts"]
        if START - 0.01 <= t <= END + 0.01
    ]
    if cuts and cuts[0] > 0.0:
        cuts.insert(0, 0.0)
    if cuts and cuts[-1] < round(DURATION, 4):
        cuts.append(round(DURATION, 4))

    i0 = int(round(START * FPS))
    energy = [
        round(float(v), 3) for v in beats_raw["energy_60fps"][i0 : i0 + DURATION_FRAMES]
    ]
    bass = [
        round(float(v), 3) for v in beats_raw["bass_60fps"][i0 : i0 + DURATION_FRAMES]
    ]
    while len(energy) < DURATION_FRAMES:
        energy.append(energy[-1] if energy else 0.0)
    while len(bass) < DURATION_FRAMES:
        bass.append(bass[-1] if bass else 0.0)

    rel_words = []
    for w in tx_raw["words"]:
        if w["end"] >= START and w["start"] <= END:
            rel_words.append(
                {
                    "w": w["w"],
                    "start": round(max(0.0, w["start"] - START), 3),
                    "end": round(min(DURATION, w["end"] - START), 3),
                }
            )

    phrases = [
        {
            "id": "pickup",
            "kind": "pickup",
            "label": "AEROSMITH",
            "start": 0.0,
            "end": 0.5,
            "words": words([("AEROSMITH", 0.02, 0.48)]),
        },
        {
            "id": "phrase-1a",
            "kind": "hero1",
            "label": "RAG DOLL, LIVIN' IN A MOVIE",
            "start": 0.5,
            "end": 2.3,
            "words": words(
                [
                    ("RAG", 0.5, 0.72),
                    ("DOLL", 0.72, 0.95),
                    ("LIVIN'", 1.24, 1.62),
                    ("IN", 1.64, 1.82),
                    ("A", 1.82, 1.92),
                    ("MOVIE", 1.92, 2.3),
                ]
            ),
        },
        {
            "id": "phrase-1b",
            "kind": "hero1b",
            "label": "HOT TRAMP, DADDY'S LITTLE CUTIE",
            "start": 2.3,
            "end": 5.0,
            "words": words(
                [
                    ("HOT", 2.3, 2.62),
                    ("TRAMP", 2.62, 3.42),
                    ("DADDY'S", 3.82, 4.28),
                    ("LITTLE", 4.28, 4.44),
                    ("CUTIE", 4.44, 5.0),
                ]
            ),
        },
        {
            "id": "ticker-1",
            "kind": "ticker",
            "label": "You're so fine, they'll never see ya leavin' by the back door, man",
            "start": 5.0,
            "end": 9.88,
            "words": words(
                [
                    ("YOU'RE", 5.0, 5.46),
                    ("SO", 5.46, 5.64),
                    ("FINE,", 5.64, 6.06),
                    ("THEY'LL", 6.36, 6.52),
                    ("NEVER", 6.52, 6.72),
                    ("SEE", 6.72, 6.92),
                    ("YA", 6.92, 7.08),
                    ("LEAVIN'", 7.08, 7.3),
                    ("BY", 7.3, 7.58),
                    ("THE", 7.58, 7.7),
                    ("BACK", 7.7, 7.9),
                    ("DOOR,", 7.9, 8.34),
                ]
            ),
        },
        {
            "id": "phrase-2a",
            "kind": "hero2",
            "label": "HOT TIME, GET IT WHILE IT'S EASY",
            "start": 9.88,
            "end": 12.6,
            "words": words(
                [
                    ("HOT", 10.32, 10.76),
                    ("TIME", 10.76, 11.28),
                    ("GET", 11.72, 11.8),
                    ("IT", 11.8, 11.9),
                    ("WHILE", 11.9, 12.04),
                    ("IT'S", 12.04, 12.28),
                    ("EASY", 12.28, 12.6),
                ]
            ),
        },
        {
            "id": "ticker-2",
            "kind": "ticker",
            "label": "I don't mind, a come on up and see me",
            "start": 12.6,
            "end": 15.94,
            "words": words(
                [
                    ("I", 12.6, 13.16),
                    ("DON'T", 13.16, 13.36),
                    ("MIND,", 13.36, 13.7),
                    ("A", 13.7, 14.08),
                    ("COME", 14.08, 14.24),
                    ("ON", 14.24, 14.32),
                    ("UP", 14.32, 14.5),
                    ("AND", 14.5, 14.72),
                    ("SEE", 14.72, 14.94),
                    ("ME", 14.94, 15.36),
                ]
            ),
        },
        {
            "id": "phrase-3",
            "kind": "triple",
            "label": "RAG DOLL — BABY, WON'T YOU DO ME ×3",
            "start": 15.94,
            "end": 19.58,
            "words": words(
                [
                    ("RAG", 15.94, 16.15),
                    ("DOLL", 16.15, 16.38),
                    ("BABY", 16.86, 17.06),
                    ("WON'T", 17.06, 17.18),
                    ("YOU", 17.18, 17.32),
                    ("DO", 17.32, 17.44),
                    ("ME", 17.44, 17.68),
                    ("BABY", 17.68, 17.88),
                    ("WON'T", 17.88, 18.18),
                    ("YOU", 18.18, 18.32),
                    ("DO", 18.32, 18.52),
                    ("ME", 18.52, 18.66),
                    ("BABY", 18.68, 18.88),
                    ("WON'T", 18.88, 19.14),
                    ("YOU", 19.14, 19.28),
                    ("DO", 19.28, 19.44),
                    ("ME", 19.44, 19.58),
                ]
            ),
        },
        {
            "id": "phrase-4",
            "kind": "outro",
            "label": "LIKE YOU DONE BEFORE?",
            "start": 19.58,
            "end": round(DURATION, 3),
            "words": words(
                [
                    ("LIKE", 19.58, 19.76),
                    ("YOU", 19.76, 19.92),
                    ("DONE", 19.92, 20.24),
                    ("BEFORE?", 20.24, 21.2),
                ]
            ),
        },
    ]

    gaps = [round(cuts[i + 1] - cuts[i], 4) for i in range(len(cuts) - 1)]
    broll_by_scene = {
        "pickup": ["broll/clip_04.mp4", "broll/clip_01.mp4"],
        "phrase1a": ["broll/clip_01.mp4", "broll/clip_02.mp4", "broll/clip_03.mp4"],
        "phrase1b": ["broll/clip_02.mp4", "broll/clip_03.mp4", "broll/clip_06.mp4"],
        "ui1": [
            "broll/clip_07.mp4",
            "broll/clip_04.mp4",
            "broll/clip_05.mp4",
            "broll/clip_06.mp4",
        ],
        "phrase2a": ["broll/clip_06.mp4", "broll/clip_03.mp4", "broll/clip_08.mp4"],
        "ui2": [
            "broll/clip_07.mp4",
            "broll/clip_04.mp4",
            "broll/clip_02.mp4",
            "broll/clip_03.mp4",
        ],
        "triple": [
            "broll/clip_01.mp4",
            "broll/clip_08.mp4",
            "broll/clip_09.mp4",
            "broll/clip_10.mp4",
            "broll/clip_11.mp4",
            "broll/clip_12.mp4",
        ],
        "outro": [
            "broll/clip_05.mp4",
            "broll/clip_11.mp4",
            "broll/clip_12.mp4",
            "broll/clip_09.mp4",
        ],
    }

    out = {
        "title": "Rag Doll",
        "artist": "Aerosmith",
        "album": "Permanent Vacation",
        "year": "1987",
        "audioFile": "audio/rag-doll-aerosmith.flac",
        "coverFile": "cover.jpg",
        "audioTotalDuration": round(float(beats_raw["duration"]), 4),
        "startSec": START,
        "endSec": END,
        "duration": round(DURATION, 4),
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "durationInFrames": DURATION_FRAMES,
        "bpm": beats_raw["bpm"],
        "maxCutGapSec": max(gaps) if gaps else 0.0,
        "beats": beats,
        "downbeats": downbeats,
        "cuts": cuts,
        "energy": energy,
        "bass": bass,
        "phrases": phrases,
        "words": rel_words,
        "brollClips": [f"broll/clip_{i:02d}.mp4" for i in range(1, 13)],
        "brollByScene": broll_by_scene,
    }

    dest = ROOT / "src" / "editData.json"
    dest.write_text(json.dumps(out, separators=(",", ":")), encoding="utf-8")
    print(
        f"Wrote {dest} | frames={DURATION_FRAMES} | beats={len(beats)} | "
        f"cuts={len(cuts)} | max_gap={out['maxCutGapSec']:.4f}s | phrases={len(phrases)}"
    )


if __name__ == "__main__":
    main()
