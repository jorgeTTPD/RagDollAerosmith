# Versiones de estilo — Rag Doll (Aerosmith)

Todas usan el mismo audio intacto, timing, B-roll y composición; solo cambia el tema visual.
Selección con props de Remotion: `--props='{"theme":"<id>"}'`. Default: `gold`.

| Versión | id | Nombre | Paleta de letras | Notas |
| --- | --- | --- | --- | --- |
| v1 | `gold` | Gold Original | Amarillo oro + carmesí + crema | Versión original conservada. |
| v2 | `crimson` | Crimson Editorial | Blanco + rojo carmesí | Sin amarillo. Más editorial y limpio. |
| v3 | `violet` | Violet Neon | Magenta + violeta + cian | Sin amarillo. Cursiva, neón nocturno. |
| v4 | `mono` | Mono & Blood | Blanco + rojo sangre | Sin amarillo. Fondo casi monocromo. |
| v5 | `cobalt` | Cobalt Stage | Azul claro + azul cobalto + blanco | Sin amarillo. Escenario frío. |

## Contact sheets

- `out/versions/gold_sheet.jpg`
- `out/versions/crimson_sheet.jpg`
- `out/versions/violet_sheet.jpg`
- `out/versions/mono_sheet.jpg`
- `out/versions/cobalt_sheet.jpg`

## Comandos

Stills:

```bash
npx remotion still src/index.ts RagDollEdit out/still.png --frame=1172 --props='{"theme":"violet"}'
```

Preview local:

```bash
npx remotion render src/index.ts RagDollEdit out/preview-low.mp4 \
  --props='{"theme":"violet"}' --scale=0.35 --codec=h264 --crf=38 \
  --jpeg-quality=35 --x264-preset=ultrafast --audio-codec=aac --audio-bitrate=96k
```

Render final 1080p60: workflow `.github/workflows/render.yml` con input `theme` (`gold`, `crimson`, `violet`, `mono` o `cobalt`).
