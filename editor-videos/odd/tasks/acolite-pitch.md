# Edición del pitch Acolite

Objetivo: entregar un pitch editable y H.264/AAC en 1920×1080, con voz original, subtítulos por palabra, capturas reales y gráficos de apoyo. Alcance autorizado: editor-videos y sus entregables. El prototipo se consulta en solo lectura.

- [ ] AP-1. Preparar transcripción corregida, cortes y guion con tiempos. Ruta delegada: varios archivos de datos y documentación. Comprobar palabras/pausas y los límites de los cortes.
- [ ] AP-2. Componer el montaje y los recursos editables. Ruta delegada: varios componentes, recursos y secuencias. Comprobar Studio, tipos y fotogramas de cada escena.
- [ ] AP-3. Exportar MP4 y revisar continuidad y voz. Ruta directa para render/verificación. Comprobar dimensiones, códecs, duración, sincronía y niveles.

Modo TDD: no se encontró activación; verificación funcional con TypeScript, Remotion CLI y FFmpeg. RDD sin habilitación explícita. Estrategia de entrega: excepción a un único archivo de salida local; no se ha solicitado PR. Estimación: ~400 líneas de código editorial, sin contar datos de Whisper y medios generados. Rama feature/acolite-pitch-edit. Espejo Engram pendiente por bloqueo de escritura del almacén.
