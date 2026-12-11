# Jerarquía de color del texto de Acolite

## Objetivo

Reducir el morado en la tipografía de todo el prototipo React/Vite. Usar tinta carbón para títulos, campos y etiquetas, y gris neutro para texto secundario. Reservar el violeta para marca, áreas focales, acciones y estados seleccionados. Conservar el dorado y los colores semánticos de la interfaz.

## Trabajo

- [x] **NT-01** Ajustar los roles de texto en los tokens y sus excepciones. Ruta delegada directa por mapeo de más de cuatro archivos y cambios coordinados en seis hojas de estilo. El carbón `#29282d` y el gris `#56535b` se aplican a la lectura general. Las acciones y estados activos mantienen el acento. Se corrigió el contraste de los encabezados de notificaciones y perfil, la ayuda de acceso y los importes sobre lavanda y violeta. Commit `0b2fab1`, 275 líneas de autoría.

TDD desactivado según AF-09 de `odd/tasks/acolite-responsive-frontend.md`. Sin runner configurado. Comprobaciones: compilación Vite, `git diff --check`, detector local de Impeccable y Chrome. Entrega `ask-on-risk`, previsión inferior a 400 líneas. El CLI `gentle-ai` no está disponible para consultar RDD ni inicializar CodeGraph.

## Verificación

- Chrome completó 54 comprobaciones de render a 390 y 1440 px en las 26 rutas declaradas, con las dos variantes de notificaciones. Se revisaron capturas, color efectivo y contrastes medibles de texto. La comparación de texto violeta oscuro pasó de 752 a 102 fragmentos. En el inicio de Daniel pasó de 23 a 2 a 1440 px. Sin desbordamiento horizontal ni excepciones durante el recorrido.
- Compilación de producción y `git diff --check` aprobaron. El motor actual de Impeccable no estaba instalado. El detector local 0.1.5 devolvió cero hallazgos. RDD sin gestionar, CLI no disponible.

Siguiente paso: revisar las capturas de escritorio y móvil de esta pasada.
