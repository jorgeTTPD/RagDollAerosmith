# Versiones de estilo — Rag Doll (Aerosmith)

Todas usan el mismo audio intacto, timing, B-roll y composición; se combinan libremente
dos ejes: **tema de color** (`theme`) y **pack de movimiento** (`motion`).
Selección con props de Remotion: `--props='{"theme":"<id>","motion":"<id>"}'`.
Defaults: `gold` + `classic` (v1 original).

## Temas de color (`theme`)

| Versión | id | Nombre | Paleta de letras | Notas |
| --- | --- | --- | --- | --- |
| v1 | `gold` | Gold Original | Amarillo oro + carmesí + crema | Versión original conservada. |
| v2 | `crimson` | Crimson Editorial | Blanco + rojo carmesí | Sin amarillo. Más editorial y limpio. |
| v3 | `violet` | Violet Neon | Magenta + violeta + cian | Sin amarillo. Cursiva, neón nocturno. |
| v4 | `mono` | Mono & Blood | Blanco + rojo sangre | Sin amarillo. Fondo casi monocromo. |
| v5 | `cobalt` | Cobalt Stage | Azul claro + azul cobalto + blanco | Sin amarillo. Escenario frío. |

Contact sheets: `out/versions/<theme>_sheet.jpg`

## Packs de movimiento (`motion`)

| Pack | id | Nombre | Qué añade |
| --- | --- | --- | --- |
| M0 | `classic` | Classic Cut | Cámara y cortes originales de la v1 (sin overlay extra). |
| M1 | `glitch` | Glitch Cut | Saltos de señal en cada corte, bandas RGB, scanlines, slices horizontales y HUD. |
| M2 | `cinema` | Cinema Frame | Letterbox 2.00:1, grano de película, viñeta, luz de fuga y cámara pesada. |
| M3 | `pop` | Pop Comic | Marco grueso de cómic, trama de puntos, sello “RAG!”, líneas de velocidad y rebote. |
| M4 | `whip` | Whip Kinetic | Latigazos laterales con blur, estelas de velocidad, marco visor y viñeta. |
| M5 | `soft` | Soft Motion | Transiciones sedosas, zoom lento, bokeh, viñeta y marco fino redondeado. |

Contact sheets: `out/motions/<motion>_sheet.jpg`  
Clips de 3 s (clímax triple, 768×432): `out/motions/clips/<motion>_triple.mp4`

## Combinaciones recomendadas (v6–v9)

| Combo | theme | motion | Nombre |
| --- | --- | --- | --- |
| v6 | `crimson` | `glitch` | Crimson Glitch |
| v7 | `violet` | `cinema` | Violet Cinema |
| v8 | `mono` | `pop` | Mono Pop Comic |
| v9 | `cobalt` | `whip` | Cobalt Whip |
| v10 | `crimson` | `soft` | Crimson Soft |

## Comandos

Still:

```bash
npx remotion still src/index.ts RagDollEdit out/still.png --frame=1124 --props='{"theme":"violet","motion":"cinema"}'
```

Preview local:

```bash
npx remotion render src/index.ts RagDollEdit out/preview-low.mp4 \
  --props='{"theme":"violet","motion":"cinema"}' --scale=0.35 --codec=h264 --crf=38 \
  --jpeg-quality=35 --x264-preset=ultrafast --audio-codec=aac --audio-bitrate=96k
```

Render final 1080p60: workflow `.github/workflows/render.yml` con inputs `theme` y `motion`.
