import json
import subprocess
from pathlib import Path
import numpy as np

SR = 22050
N_FFT = 1024
HOP = 256
FPS = 60
MAX_INTERVAL = 0.5


def load_pcm_mono(audio_path: Path) -> np.ndarray:
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        str(audio_path),
        "-f",
        "f32le",
        "-ac",
        "1",
        "-ar",
        str(SR),
        "pipe:1",
    ]
    proc = subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return np.frombuffer(proc.stdout, dtype=np.float32)


def normalize(x: np.ndarray) -> np.ndarray:
    p99 = np.percentile(x, 99.5) if len(x) else 1.0
    if p99 <= 1e-9:
        return np.zeros_like(x)
    return np.clip(x / p99, 0.0, 1.5)


def compute_onset_features(samples: np.ndarray):
    n_frames = 1 + max(0, (len(samples) - N_FFT) // HOP)
    idx = np.arange(N_FFT)[None, :] + (np.arange(n_frames) * HOP)[:, None]
    window = np.hanning(N_FFT).astype(np.float32)
    frames = samples[idx] * window[None, :]
    mag = np.abs(np.fft.rfft(frames, axis=1))
    freqs = np.fft.rfftfreq(N_FFT, d=1.0 / SR)

    log_mag = np.log1p(mag * 10.0)
    diff = np.maximum(0.0, np.diff(log_mag, axis=0, prepend=log_mag[:1]))

    bass_mask = (freqs >= 30) & (freqs < 180)
    mid_mask = (freqs >= 180) & (freqs < 2000)
    high_mask = (freqs >= 2000) & (freqs < 8000)

    flux_full = diff.mean(axis=1)
    flux_bass = diff[:, bass_mask].mean(axis=1)
    flux_high = diff[:, high_mask].mean(axis=1)

    onset = 0.45 * normalize(flux_bass) + 0.35 * normalize(flux_full) + 0.20 * normalize(flux_high)
    energy_bass = normalize(mag[:, bass_mask].mean(axis=1))
    energy_mid = normalize(mag[:, mid_mask].mean(axis=1))
    energy_high = normalize(mag[:, high_mask].mean(axis=1))
    energy_total = normalize(np.sqrt((frames ** 2).mean(axis=1)))

    return {
        "onset": onset,
        "flux_bass": normalize(flux_bass),
        "energy_total": energy_total,
        "energy_bass": energy_bass,
        "energy_mid": energy_mid,
        "energy_high": energy_high,
    }


def estimate_bpm(onset: np.ndarray, fps_env: float, min_bpm: float = 85.0, max_bpm: float = 155.0) -> float:
    x = onset - onset.mean()
    n = 1 << int(np.ceil(np.log2(len(x) * 2)))
    spec = np.fft.rfft(x, n=n)
    ac = np.fft.irfft(spec * np.conj(spec), n=n)[: len(x)]
    ac /= max(ac[0], 1e-9)

    lag_min = int(round(fps_env * 60.0 / max_bpm))
    lag_max = int(round(fps_env * 60.0 / min_bpm))
    lags = np.arange(lag_min, lag_max + 1)
    bpms = 60.0 * fps_env / lags
    prior = np.exp(-0.5 * ((np.log2(bpms / 115.0)) / 0.55) ** 2)
    scores = ac[lags] * prior
    best_lag = lags[int(np.argmax(scores))]
    if 1 <= best_lag < len(ac) - 1:
        y0, y1, y2 = ac[best_lag - 1], ac[best_lag], ac[best_lag + 1]
        denom = y0 - 2 * y1 + y2
        if abs(denom) > 1e-9:
            best_lag = best_lag + 0.5 * (y0 - y2) / denom
    return float(60.0 * fps_env / best_lag)


def track_beats(onset: np.ndarray, period_frames: float) -> np.ndarray:
    n = len(onset)
    score = np.zeros(n, dtype=np.float64)
    back = np.full(n, -1, dtype=np.int32)
    lo = max(1, int(round(period_frames * 0.5)))
    hi = int(round(period_frames * 2.0))
    tightness = 120.0

    offs = np.arange(-hi, -lo + 1)
    penalties = -tightness * (np.log(-offs / period_frames) ** 2)

    for i in range(n):
        valid = i + offs
        mask = valid >= 0
        if not np.any(mask):
            score[i] = onset[i]
            continue
        prev_idx = valid[mask]
        cand = score[prev_idx] + penalties[mask]
        best = int(np.argmax(cand))
        if cand[best] > 0:
            score[i] = onset[i] + cand[best]
            back[i] = prev_idx[best]
        else:
            score[i] = onset[i]

    end_start = max(0, n - int(round(period_frames)))
    curr = end_start + int(np.argmax(score[end_start:]))
    beats = []
    while curr >= 0:
        beats.append(curr)
        curr = back[curr]
    beats.reverse()
    return np.array(beats, dtype=np.int32)


def enforce_max_interval(times: list[float], duration: float, max_gap: float = MAX_INTERVAL) -> list[float]:
    if not times:
        return [round(t, 4) for t in np.arange(0.0, duration, 0.45)]
    pts = [0.0] + [t for t in times if 0.0 < t < duration] + [duration]
    out = [0.0]
    for a, b in zip(pts[:-1], pts[1:]):
        gap = b - a
        if gap > max_gap:
            n_sub = int(np.ceil(gap / max_gap))
            for k in range(1, n_sub):
                out.append(round(a + gap * k / n_sub, 4))
        out.append(round(b, 4))
    return out


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    audio_path = root / "public" / "audio" / "rag-doll-aerosmith.flac"
    out_path = root / "data" / "beats.json"

    samples = load_pcm_mono(audio_path)
    duration = len(samples) / SR
    fps_env = SR / HOP

    feats = compute_onset_features(samples)
    onset = feats["onset"]
    bpm = estimate_bpm(onset, fps_env)
    period_frames = fps_env * 60.0 / bpm
    beat_frames = track_beats(onset, period_frames)
    beat_times = [round(float(f / fps_env), 4) for f in beat_frames]

    best_phase = max(
        range(4),
        key=lambda p: float(np.mean(feats["energy_bass"][beat_frames[p::4]])) if len(beat_frames[p::4]) else 0.0,
    )
    downbeats = [beat_times[i] for i in range(best_phase, len(beat_times), 4)]
    cuts = enforce_max_interval(beat_times, duration, MAX_INTERVAL)

    env_times = np.arange(len(onset)) / fps_env
    frame_times = np.arange(int(np.ceil(duration * FPS))) / FPS
    energy_60 = np.interp(frame_times, env_times, feats["energy_total"])
    bass_60 = np.interp(frame_times, env_times, feats["energy_bass"])

    gaps = np.diff(cuts) if len(cuts) > 1 else np.array([0.0])
    payload = {
        "duration": round(duration, 4),
        "bpm": round(bpm, 2),
        "beat_interval_s": round(60.0 / bpm, 4),
        "fps": FPS,
        "beat_count": len(beat_times),
        "cut_count": len(cuts),
        "max_cut_gap_s": round(float(gaps.max()), 4),
        "downbeat_phase": best_phase,
        "beats": beat_times,
        "downbeats": downbeats,
        "cuts": cuts,
        "energy_60fps": [round(float(v), 3) for v in energy_60],
        "bass_60fps": [round(float(v), 3) for v in bass_60],
    }
    out_path.write_text(json.dumps(payload), encoding="utf-8")

    # Compare candidate choruses from embedded lyrics timing
    candidates = [
        ("Chorus 1", 23.0, 44.5),
        ("Chorus 2", 75.5, 97.5),
        ("Chorus 3", 118.0, 141.5),
        ("Chorus 4 (outro A)", 186.0, 208.0),
        ("Chorus 5 (outro B)", 208.0, 230.0),
    ]
    print(
        f"Duration: {duration:.2f}s | BPM: {bpm:.2f} ({60/bpm:.3f}s/beat) | "
        f"Beats: {len(beat_times)} | Downbeats: {len(downbeats)} | "
        f"Cuts (<=0.5s): {len(cuts)} | Max gap: {gaps.max():.4f}s"
    )
    print("\n--- Chorus energy comparison ---")
    for name, s, e in candidates:
        sf, ef = int(s * FPS), min(len(energy_60), int(e * FPS))
        e_mean = float(np.mean(energy_60[sf:ef]))
        b_mean = float(np.mean(bass_60[sf:ef]))
        e_peak = float(np.max(energy_60[sf:ef]))
        b_in = [b for b in beat_times if s - 0.5 <= b <= s + 0.5]
        print(f"{name:20s} [{s:6.2f}-{e:6.2f}] energy={e_mean:.3f} peak={e_peak:.3f} bass={b_mean:.3f} near_beats={b_in}")


if __name__ == "__main__":
    main()
