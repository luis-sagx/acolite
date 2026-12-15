# Edición del pitch Acolite

Objetivo: entregar un pitch editable y H.264/AAC en 1920×1080, con voz original, subtítulos por palabra, capturas reales y gráficos de apoyo. Alcance autorizado: editor-videos y sus entregables. El prototipo se consulta en solo lectura.

- [x] AP-1. Preparar transcripción corregida, cortes y guion con tiempos. Ruta delegada: varios archivos de datos y documentación. Comprobar palabras/pausas y los límites de los cortes.
- [x] AP-2. Componer el montaje y los recursos editables. Ruta delegada: varios componentes, recursos y secuencias. Comprobar Studio, tipos y fotogramas de cada escena.
- [x] AP-3. Exportar MP4 y revisar continuidad y voz. Ruta directa para render/verificación. Comprobar dimensiones, códecs, duración, sincronía y niveles.

Modo TDD: no se encontró activación; verificación funcional con TypeScript, Remotion CLI y FFmpeg. RDD sin habilitación explícita. Estrategia de entrega: exception-ok para la entrega local, sin PR. Estimación: ~400 líneas de código editorial, sin contar datos de Whisper y medios generados. Rama feature/acolite-pitch-edit. Espejo local Engram asociado al tema odd/acolite-pitch/tasks.

## Evidencia

- AP-1: commit 2e4d9bd. 419 palabras, siete tramos, 4.520 fotogramas. Se comprobó que los subtítulos quedan dentro de los tramos y no se superponen. Pausas medidas con FFmpeg. Whisper Small completó una segunda transcripción local en CPU. Se guardó la salida y se compararon 393 palabras coincidentes (mediana de 0 ms y percentil 95 de 40 ms).
- AP-2: commit 28cdfb5. TypeScript y ESLint pasaron. Se comprobó que los 4.520 fotogramas tienen una única escena asignada. Se generaron y revisaron 25 capturas. Tras la revisión se redujeron el logotipo de portada y cierre, y el acercamiento al prototipo.
- AP-3: commit e9cffbb. output/Acolite_Pitch_Editado.mp4, 1920×1080, 25 fps, 4.520 fotogramas, 180,80 s, H.264 y AAC mono a 48 kHz. Remotion Studio compiló AcolitePitch y ESLint/TypeScript pasaron. Se revisaron 25 fotogramas extraídos del MP4 final. Tras limitar los picos, FFmpeg midió −16,7 LUFS y −2,2 dBTP. Una muestra en cada tramo de voz dio un desfase de 0 ms respecto de la voz procesada. Se conservó el archivo original. El render continuo se recuperó al exportar en cuatro tramos y ensamblarlos localmente. Siguiente paso: presentar o ajustar la composición en Studio.

## Ajuste de imagen del presentador

- [x] AP-4. Reducir los bloques negros percibidos en los planos de cámara y conservar la edición. La comparación confirmó que los macro bloques ya aparecen en la fuente original. Se aplicó mediana espacial al material y se redujo el tamaño en pantalla en escenas con presentador. Se volvió a exportar en cuatro segmentos y se ensambló el video. Revisé cinco fotogramas del resultado. Evidencia: H.264, AAC, 1920×1080, 25 fps, 4.520 fotogramas y 180,80 s.
- El daño de compresión original sigue algo visible, pero ahora ocupa menos pantalla y los bloques negros grandes se suavizan.

- [x] AP-5. Mantener un saludo con el tramo inicial de cámara más limpio y cubrir los demás planos dañados con visuales de Acolite. Conservar la voz, los cortes y los subtítulos. Ruta delegada para plan de escenas y el montaje, con exportación y revisión de fotogramas por el orquestador. Comprobar el punto de salida de cámara, la continuidad y el MP4.

  Evidencia: salida de cámara a los 2,00 s del montaje. Revisé el saludo, la transición y fotogramas de las 25 escenas. ESLint, TypeScript y git diff --check pasaron. MP4 H.264 1920×1080 a 25 fps y 180,80 s. La huella de audio AAC coincidió con la exportación anterior. El render en paralelo se interrumpió y se completó en ocho tramos consecutivos.

- [x] AP-6. Reincorporar el presentador en las tarjetas durante los tramos visualmente más limpios y cubrir solo los intervalos con artefactos fuertes. Mantener las 25 escenas, los subtítulos y la pista de voz. Validar la selección visual, los fotogramas y sincronía de audio.

  Evidencia: commit 0f38c7c. Cámara visible en 0–5,6 s, 33–94 s, 109–126 s y 177–194 s del original. Los intervalos más corruptos usan tarjetas de marca, productos o diagramas. Se revisaron 20 fotogramas del MP4, ESLint y TypeScript pasaron. Salida H.264/AAC 1920×1080 a 25 fps, duración 180,80 s y huella de audio igual a la exportación previa.

- [x] AP-7. Mantener la cara en más tarjetas donde la fuente conserva detalle reconocible y evitar filtros de restauración que formen bloques. Conservar gráficos para los pasajes con macro bloques fuertes. Verificar al menos una tarjeta de cada tramo reincorporado, audio original y parámetros del MP4.

  Ruta: delegada. Evidencia: commit 63f68b5. La cámara usa el video original sin recorte 4:3 y sin el zoom marcado de versiones previas. Permanece en las tomas revisadas como aceptables (29–46 s, 87,64–94 s, 109–117 s, 141–149 s y 154–181,72 s del original); las tomas con macro bloques fuertes quedan cubiertas con gráficos. Revisé diez fotogramas de la exportación y confirmé que conserva rostro, tarjetas, prototipo, subtítulos y cierre sin huecos negros. Salida H.264 High, 1920×1080, 25 fps, 4.520 fotogramas, 180,80 s; AAC LC mono a 48 kHz. La huella SHA-256 del audio coincide con la exportación anterior. `npm run lint` y `git diff --check` pasaron. El SHA-256 de `public/SagnayLuis_Pitch.mp4` sigue igual; el original no se modificó. Espejo Engram pendiente porque no hay herramienta de memoria disponible en esta sesión.

- [x] AP-8. Mostrar el rostro en más partes del prototipo y los diagramas mediante una ventana discreta. Mantener las tomas completas existentes y cubrir los fragmentos con macro bloques notorios; conservar el audio, subtítulos, interfaz y duración.

  Ruta: delegada, por cambios coordinados en el componente de escena y sus estilos. Evidencia: commit 85082e4. Se añadieron insertos de 360×203 px en 41,32–46 s, 83–87,64 s, 93,12–100 s y 116,52–121,32 s del original, sin cubrir la interfaz ni los subtítulos. No se amplió el plano grande a 149–154 s porque los fotogramas de esa toma tienen bloques fuertes; tampoco se muestra rostro en 125–141 s. Revisé diez fotogramas del MP4 y confirmé que los insertos conservan la escala discreta y el encuadre de la cámara original. `npm run lint` (ESLint + TypeScript) y `git diff --check` pasaron. La exportación conserva 4.520 fotogramas, 180,80 s, H.264 High 1920×1080/25 fps y AAC LC mono/48 kHz; la huella de audio coincide con AP-7 y la huella del video original no cambió. Espejo Engram pendiente por falta de herramienta disponible.

- [x] AP-9. Aumentar la presencia del narrador al comienzo: prolongar el plano de introducción hasta el inicio del primer bloque y mostrar una miniatura en las primeras tarjetas. Añadirla también a la tarjeta de beneficios que hoy no muestra cámara. Mantener el audio, subtítulos, texto y marca; reducir la miniatura en los tramos con macro bloques.

  Ruta: delegada, por cambios coordinados en el componente de escena y sus estilos. El plano inicial permanece hasta 6,4 s; se añadieron insertos de 280×158 px durante 6,4–27,6 s y 125,76–141 s del original, incluyendo escenas de título. Revisé nueve fotogramas del MP4 final: el rostro aparece en la introducción y a lo largo de las primeras tarjetas, sin tapar los textos; en el cierre del bloque de beneficios la cámara vuelve a una composición grande. `npm run lint` (ESLint + TypeScript) y `git diff --check` pasaron. Render final H.264 1920×1080, 25 fps, 180,8 s con audio AAC mono de la versión anterior remultiplexado; el original conserva la huella `2fe2353a008aa68a941e2960971faf2b1296af7f9945d0d609343582bbe43090`. Hoja visual: `output/Acolite_Revision_Escenas.jpg`. Commit de unidad: `7294366`. Espejo Engram pendiente por falta de herramienta disponible.
