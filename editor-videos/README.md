# Acolite · Pitch

Montaje editable en Remotion de 3:00,80. La composición `AcolitePitch` está en Full HD horizontal, a 25 fps.

```sh
npm run dev
npx remotion render AcolitePitch output/Acolite_Pitch_Editado.mp4 --codec=h264 --audio-codec=aac --crf=18 --pixel-format=yuv420p
```

En una máquina sin el navegador de Remotion disponible, añade `--browser-executable=/ruta/al/navegador-local` al comando de render.

## Edición

- `src/pitchPlan.ts` contiene las 25 escenas con tiempos en segundos del original.
- `src/cuts.json` contiene los intervalos conservados, en cuadros de origen a 25 fps y con final exclusivo.
- `src/captions.json` contiene las palabras corregidas con sus tiempos originales. El componente de subtítulos agrupa las palabras, conserva su reloj y resalta el concepto activo.
- `src/PitchScene.tsx` y `src/PitchGraphics.tsx` contienen el diseño de escenas, los diagramas y los mockups.
- `public/acolite/` contiene el material preparado para el montaje, incluidos el presentador y la voz procesada. La grabación fuente sigue en `public/SagnayLuis_Pitch.mp4`.

Consulta la [transcripción](docs/Transcripcion.md) y los [recursos del prototipo](docs/Recursos.md).
