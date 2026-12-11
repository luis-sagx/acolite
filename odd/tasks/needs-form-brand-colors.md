# Iconos de solicitud y colores de marca

## Objetivo y alcance

Facilitar la lectura de «Cuéntanos qué necesitas» e integrar la marca con la paleta de Acolite. Usar iconos Lucide en violeta en los controles y los colores de marca `#392957` y `#f5c542` en el isotipo y logotipo existentes. Conservar las formas de la marca, sus dimensiones y su transparencia. Mantener las etiquetas, valores de demostración y destinos del formulario.

## Trabajo

- [x] **NB-01** Asociar iconos con los campos de la solicitud y conservar el espacio de lectura en pantallas pequeñas. Ruta delegada directa por lectura preparatoria y coordinación de JSX y CSS. Los iconos Lucide acompañan a las etiquetas y el adjunto conserva su icono en violeta. El botón de regreso apunta a la izquierda y tiene nombre accesible. Compilación, `git diff --check` y detector de Impeccable 0.1.5 aprobaron. En Chrome a 320, 390 y 1440 px se verificaron iconos, ausencia de desbordamiento, regreso, cambio de modalidad y publicación simulada. Commit `50cab42`.
- [x] **NB-02** Actualizar las variantes de isotipo y logotipo con la paleta vigente. Ruta delegada directa por coordinación de cuatro recursos y el CSS de portada. El pin y el punto de la i llevan el amarillo. Las cuatro variantes contienen los dos colores exactos y conservan dimensiones y canal alfa byte a byte. Se retiró el filtro monocromo de la portada. Compilación, `git diff --check`, detector local de Impeccable 0.1.5 y comprobación en Chrome a 320, 390 y 1440 px aprobaron. Commit `0c9590b`.

TDD desactivado según la decisión registrada en `odd/tasks/acolite-responsive-frontend.md`. El proyecto no declara runner de pruebas. Ejecutar compilación de producción, `git diff --check` y comprobación en Chrome. Entrega `ask-on-risk`. Previsión inferior a 400 líneas de código. RDD sin gestionar en esta sesión, CLI `gentle-ai` no disponible.

La versión actual del motor de Impeccable no estaba instalada. Se complementó el detector local con capturas de Chrome. El directorio de bloqueo de Vite ya aparecía como no rastreado antes del trabajo.

Siguiente paso: recorrer el formulario desde la vista de vecino.
