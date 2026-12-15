# Edición del pitch Acolite

Objetivo: entregar un pitch editable y H.264/AAC en 1920×1080, con voz original, subtítulos por palabra, capturas reales y gráficos de apoyo. Alcance autorizado: editor-videos y sus entregables. El prototipo se consulta en solo lectura.

- [x] AP-1. Preparar transcripción corregida, cortes y guion con tiempos. Ruta delegada: varios archivos de datos y documentación. Comprobar palabras/pausas y los límites de los cortes.
- [x] AP-2. Componer el montaje y los recursos editables. Ruta delegada: varios componentes, recursos y secuencias. Comprobar Studio, tipos y fotogramas de cada escena.
- [ ] AP-3. Exportar MP4 y revisar continuidad y voz. Ruta directa para render/verificación. Comprobar dimensiones, códecs, duración, sincronía y niveles.

Modo TDD: no se encontró activación; verificación funcional con TypeScript, Remotion CLI y FFmpeg. RDD sin habilitación explícita. Estrategia de entrega: exception-ok para la entrega local, sin PR. Estimación: ~400 líneas de código editorial, sin contar datos de Whisper y medios generados. Rama feature/acolite-pitch-edit. Espejo Engram pendiente por bloqueo de escritura del almacén.

## Evidencia

- AP-1: commit 2e4d9bd. 419 palabras, siete tramos, 4.520 fotogramas. Se comprobó que los subtítulos quedan dentro de los tramos y no se superponen. Pausas medidas con FFmpeg.
- AP-2: TypeScript y ESLint pasaron. Se comprobó que los 4.520 fotogramas tienen una única escena asignada. Se generaron y revisaron 25 capturas. Tras la revisión se redujeron el logotipo de portada y cierre, y el acercamiento al prototipo.
- AP-3: exportación en curso. Siguiente paso: validar códecs, niveles y audio, y revisar las capturas de la exportación.
