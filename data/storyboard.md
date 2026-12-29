# Storyboard — Aerosmith: Rag Doll (Chorus 3)

## Ficha técnica
- **Canción / Artista:** *Rag Doll* — Aerosmith (*Permanent Vacation*, 1987)
- **Audio intacto:** `public/audio/rag-doll-aerosmith.flac` (FLAC 44.1 kHz stereo 16-bit, `265.813 s`)
  - `SHA-256`: `413868702d528a1074f101de82ff14edd18b2743b86d7615227786ce47cab5c5` (idéntico al original en `~/Music/Rag Doll - Aerosmith.flac`)
- **Portada real:** `public/cover.jpg` (`1425×1425`)
- **Tramo elegido:** **Chorus 3** — `118.178 s → 140.643 s` (`1:58.18 → 2:20.64`)
  - Motivo: mayor energía que Coros 1 y 2 (`energy=0.608`, `peak=1.134`, `bass=0.303`), entrada limpia justo antes del grito *"Rag doll"* (`+0.50 s`), incluye el triple gancho *"baby, won't you do me ×3"* y remata directo en el arranque del solo de guitarra (sin sangrar el *"Yes, I'm movin'"* del Coro 2).
- **Duración y ritmo:** `22.465 s` · `1 348 frames @ 60 fps` (`1920×1080`)
- **BPM y grilla:** `93.37 BPM` (`0.643 s/beat`) · `36 beats` · `9 downbeats` · `71 cortes/pulsos` · `maxCutGap = 0.3251 s` (`≤ 0.5 s` cumplido)
- **Video oficial B-roll:** `https://www.youtube.com/watch?v=mrEC8xGc3ZM` (*Aerosmith - Rag Doll (Official Music Video)*, HD Remastered, Mardi Gras en Nueva Orleans)
  - Descargado 928×720 (4:3), recortado a 16:9 (`crop=928:522:0:92 → 960×540`). 12 clips mudos de `1.6 s` en `public/broll/clip_01.mp4 … clip_12.mp4` (`3.1 MB` total), seleccionados del tramo `118.7–140.0 s`.

---

## Paleta *Permanent Vacation* (extraída de `cover.jpg`)
- **Negro vinilo / escenario:** `#080808` (base) y `#140A0B` (sombras profundas)
- **Rojo carmesí (tatuajes, rosas, dados):** `#C91D2E` / `#E5283B` (acentos, glows, ecualizador, RGB split)
- **Oro / amarillo alado (logo Aerosmith):** `#F5C71A` / `#FFD83B` (palabras clave, badge, barra de progreso en picos)
- **Crema / papel editorial:** `#FFF5E4` (tipografía principal de alto contraste)
- **Tono secundario nocturno:** `#2B0D14` (gradientes de fondo y viñeta)

---

## Arquitectura de capas (sin `preserve-3d`, `z-index` estricto)
1. **`BackgroundStage`** (fuera de `CameraRig`, full-bleed `1920×1080`): clip B-roll desenfocado + gradientes carmesí/oro reactivos al `bass` + cortinas de luz estilo concierto + viñeta oscura.
2. **`CameraRig`**: deriva orbital continua + coreografía suave por escena + punch elástico en beat + micro-shake proporcional a `bass`.
3. **`SpotifyPlayer`**: tarjeta flotante estilo Spotify con portada real de *Permanent Vacation*, visor B-roll integrado (10–12 clips mudos de `1.6 s` reiniciados con `<Sequence layout="none">`), barra de progreso real (`1:58 → 2:20`), ecualizador de 24 barras reactivo, ticker de letras en compases puente y controles latiendo al beat.
4. **`KineticLyrics`**: frases grandes palabra por palabra con pop elástico, contraste crema / carmesí / oro alado, *hollow outline* y *RGB split* en palabras clave.
5. **`BeatFlash` + `FadeOut`**: destello sutil en downbeats y cierre progresivo (fade-out audio `1.35 s` cuadrático + video a negro `1.15 s` potencia `1.7`).

---

## Escaleta beat a beat (tiempo relativo)

| # | Escena | Tiempo rel. | Frames @ 60 fps | Letra (verificada LRC + Whisper) | Estado Spotify + B-roll | Cámara |
|---|---|---|---|---|---|---|
| 0 | Pickup / Golpe de entrada | `0.00–0.50 s` | `0–30` | *(remate batería / guitarra)* | Entrada tarjeta Spotify en diagonal + B-roll #1 (banda / luces Mardi Gras) | Push-in rápido + punch en beat |
| 1 | **Frase 1A (Hero)** | `0.50–2.30 s` | `30–138` | **"RAG DOLL, livin' in a movie"** | Spotify se desplaza abajo-izq; `RAG DOLL` gigante oro/carmesí | Deriva izq → der + shake bajo |
| 2 | **Frase 1B (Hero)** | `2.30–5.00 s` | `138–300` | **"HOT TRAMP, daddy's little cutie"** | Spotify compacto + visor B-roll activo (cortes cada `≤ 0.33 s`) | Zoom suave + tilt ligero |
| 3 | Respiro UI / Ticker | `5.00–9.88 s` | `300–593` | *"You're so fine, they'll never see ya leavin' by the back door, man"* | **Spotify protagonismo central** con B-roll expandido (clips de performance / calle) + ticker de letra sincronizado | Pan orbital fluido + pulso en downbeats (`6.43`, `9.00`) |
| 4 | **Frase 2A (Hero)** | `9.88–12.60 s` | `593–756` | **"HOT TIME, get it while it's easy"** | Spotify a la der; `HOT TIME` con hollow outline + RGB split rojo/oro | Punch lateral + drift ascendente |
| 5 | Respiro UI B / Ticker | `12.60–15.94 s` | `756–956` | *"I don't mind, a come on up and see me"* | Spotify centrado con ecualizador al máximo + cortes rápidos de B-roll (Steven / Joe Perry / multitud) | Dolly-in progresivo |
| 6 | **Clímax triple (Hero)** | `15.94–19.58 s` | `956–1175` | **"RAG DOLL — BABY, WON'T YOU DO ME ×3"** | Escalada tipográfica x3 apilada/centrada con flash carmesí en cada repetición (`16.86`, `17.68`, `18.68`) | Micro-shake creciente + rotación sutil alternada |
| 7 | **Remate + Cierre** | `19.58–22.47 s` | `1175–1348` | **"like you done BEFORE?"** *(arranque solo)* | Zoom-through hacia tarjeta Spotify en `2:20` + fade-out (`audio 1.35 s`, `video 1.15 s` a negro) | Pull/zoom-out final + fade |

---

## Notas antes de ejecutar
- El video oficial de 1988 trae proporción ~4:3; los 12 clips B-roll ya están recortados a `16:9` (`960×540`) sin bordes negros y verificados con *contact sheet*.
- Preview local generado en la más baja calidad (`672×378 @ 60 fps`, `1.38 MB`, 1348 frames): `out/preview-low.mp4`.
- Render final `1920×1080 @ 60 fps` (`crf=16`, `AAC 320k`) irá en GitHub Actions.
