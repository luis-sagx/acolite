# Planes para emprendedores

## Objetivo
Incorporar al prototipo frontend una pantalla de precios para los planes Gratis y Pro de Acolite.

## Problema y motivo
Los negocios necesitan entender qué reciben por suscripción y cómo el límite de propuestas del plan gratis se compara con Pro.

## Alcance autorizado
- Añadir una pantalla de planes al espacio del emprendedor y una entrada de navegación.
- Presentar Gratis a $0 con 5 propuestas públicas enviadas al mes y Pro a $6/mes con propuestas sin límite.
- Permitir ver oportunidades sin límite en ambos planes. Las invitaciones de colaboración no descuentan cupo.
- Mantener el lenguaje visual existente y adaptar tarjetas a pantallas pequeñas.
- Mantener los controles como prototipo sin cobros reales.

## Restricciones
- No alterar los archivos preexistentes sin relación que aparecen en el árbol de trabajo.
- Frontend local con datos simulados.
- CodeGraph no disponible: `gentle-ai codegraph init` respondió `command not found`.
- TDD: configuración efectiva no identificada. Runner no aplicable a esta pantalla nueva; realizar comprobación funcional ordinaria del build si está configurada.

## Tareas
- [x] PLAN-1 Añadir pantalla responsive de planes y enlazarla desde navegación del emprendedor.
- [x] PLAN-2 Cambiar Pro a propuestas sin límite y aclarar que el volumen de solicitudes depende de la actividad local.

## Criterios de aceptación
- El usuario emprendedor puede abrir Planes desde navegación en escritorio y móvil.
- Se muestran Gratis con 5 propuestas enviadas al mes y Pro con propuestas sin límite.
- La pantalla no promete un volumen de solicitudes y aclara que depende de la actividad de la zona.
- Se explica que navegar solicitudes e invitaciones de colaboración no consumen cupo.
- La vista usa estilos actuales de Acolite y responde en viewport móvil.

## Verificación
- `npm run build` completado correctamente con Vite 8.4.2.
- Revisión del diff confirma navegación emprendedora, cuotas y exclusiones de conteo en ambos tamaños.
- PLAN-2 verificado en el contenido de la tarjeta y su nota explicativa.

## Progreso y evidencia
- Exploración dirigida confirma que la navegación vive en `src/App.jsx`, la pantalla emprendedora en `src/EntrepreneurScreens.jsx` y estilos en `src/entrepreneur.css`.
- Ruta declarada: delegated direct. Disparador: el trabajo abarca tres archivos no triviales.
- Pronóstico: aproximadamente 100 líneas editadas.
- Estado: PLAN-1 y PLAN-2 implementados; build verificado.
- Commits de unidad: `157dd4a fix(pricing): clarify unlimited pro proposals` y `17afb38 feat(pricing): expose plans in entrepreneur navigation`.
- PR de entrega: https://github.com/luis-sagx/acolite/pull/3 (`feature/acolite-pitch-edit` → `main`, 26 líneas añadidas/modificadas en este slice).
- Engram: espejo pendiente; el CLI disponible no expone una interfaz de escritura identificable.

## Siguiente paso
Sincronizar el espejo de Engram cuando haya una interfaz de escritura disponible.
