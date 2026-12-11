# Impacto visual del prototipo Acolite

## Objetivo

Dar al prototipo React/Vite una primera impresión más memorable. El morado sigue como color principal y el dorado conserva su papel en las recompensas. La demo HTML autónoma sirve de referencia histórica. Se preservan las acciones, los datos de ejemplo y los 17 flujos.

## Dirección

Modo Operate con una bienvenida de presentación. Dar a la portada una composición editorial inspirada en los comercios del barrio y llevar el mismo lenguaje a los inicios de Ana y Daniel. Conservar Fraunces y Source Sans 3, y usar recursos de la marca existente.

## Trabajo

- [x] **PV-01** Reforzar la bienvenida y las vistas de entrada de ambos perfiles. Ruta delegada directa. El mapa cubrió más de cuatro archivos y la implementación coordinó marcado y estilos en cuatro archivos. La portada usa violeta profundo, un motivo de arcos con el isotipo y accesos visibles a ambos perfiles. Los inicios de Ana y Daniel retoman los arcos y concentran el color en su encabezado o acción principal. Se corrigieron la cascada que apilaba la portada en escritorio y las notas que desbordaban las tarjetas de Ana en pantallas angostas. Commit de trabajo `5134ea3`, 362 líneas de autoría.

TDD desactivado por decisión registrada en `odd/tasks/acolite-responsive-frontend.md` (AF-09 en adelante). El proyecto no declara runner de pruebas. Verificación funcional mediante Chrome y `npm run build`.

Entrega `ask-on-risk`. El cambio quedó por debajo del umbral aproximado de 400 líneas. RDD sin gestionar en esta tarea porque el CLI `gentle-ai` no está disponible para consultar el modo. Tampoco estuvo disponible el inicializador de CodeGraph, por lo que se hizo una lectura dirigida.

## Verificación

- Compilación Vite de producción y `git diff --check` aprobados.
- Chrome a 320, 390, 900 y 1440 px. Se revisaron la portada, los dos inicios y el paso a oportunidades, beneficios y registro de vecino en los cuatro anchos. Sin desbordamiento horizontal, notas cortadas, imágenes visibles rotas ni excepciones de JavaScript en esas comprobaciones.
- El motor actual de Impeccable no estaba instalado. El detector local 0.1.5 no reportó hallazgos y las capturas se revisaron directamente en Chrome. Contraste calculado en las combinaciones revisadas de texto sobre los dos violetas de marca entre 6,91:1 y 13,31:1.

Siguiente paso: revisar el prototipo con `npm run dev` o con las capturas de la sesión.
