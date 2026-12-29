import json
import os
import sys
from pathlib import Path
from faster_whisper import WhisperModel


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    audio_path = root / "public" / "audio" / "rag-doll-aerosmith.flac"
    out_path = root / "data" / "transcript.json"

    model_name = sys.argv[1] if len(sys.argv) > 1 else "small.en"
    print(f"Loading faster-whisper model: {model_name}")
    model = WhisperModel(
        model_name,
        device="cpu",
        compute_type="int8",
        local_files_only=os.environ.get("HF_HUB_OFFLINE", "1") == "1",
    )

    print(f"Transcribing {audio_path} ...")
    segments_gen, info = model.transcribe(
        str(audio_path),
        word_timestamps=True,
        language="en",
        vad_filter=False,
        beam_size=5,
        condition_on_previous_text=True,
    )

    segments = []
    words = []
    for seg in segments_gen:
        seg_words = []
        if seg.words:
            for w in seg.words:
                item = {
                    "w": w.word.strip(),
                    "start": round(float(w.start), 3),
                    "end": round(float(w.end), 3),
                    "prob": round(float(w.probability), 3),
                }
                if item["w"]:
                    seg_words.append(item)
                    words.append(item)
        segments.append(
            {
                "id": seg.id,
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": seg_words,
            }
        )
        print(f"[{seg.start:6.2f} - {seg.end:6.2f}] {seg.text.strip()}")

    payload = {
        "model": model_name,
        "language": info.language,
        "duration": round(float(info.duration), 3),
        "segments": segments,
        "words": words,
    }
    out_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {len(segments)} segments and {len(words)} words to {out_path}")


if __name__ == "__main__":
    main()
