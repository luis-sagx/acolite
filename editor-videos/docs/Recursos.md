# Recursos visuales de Acolite

Los archivos de `public/acolite/` son copias de trabajo para la composición de Remotion. El proyecto fuente Acolite se consultó en modo de solo lectura.

## Marca

- `logo.png`: logotipo transparente recortado al contenido desde `../public/logotipo-transparente.png`.
- `icon.png`: isotipo transparente recortado al contenido desde `../public/isotipo-transparente.png`.

## Capturas del prototipo

Las siete capturas vienen de `../public/evidencias/`, capturadas el 12 de diciembre de 2026. Se conservaron sus píxeles originales salvo el recorte indicado y la reducción Lanczos a 1600 px de ancho. Los archivos son WebP con calidad 91.

| Archivo | Captura fuente | Contenido | Recorte de origen (x, y, x2, y2) |
| --- | --- | --- | --- |
| `home.webp` | `screenshot_2026-12-12_20-04-00.png` | Inicio de la comunidad vecinal | (450, 2, 2824, 1536) |
| `register.webp` | `screenshot_2026-12-12_20-03-21.png` | Registro del negocio | (265, 2, 2640, 1536) |
| `request.webp` | `screenshot_2026-12-12_20-04-19.png` | Formulario para publicar una necesidad | (450, 2, 2824, 1536) |
| `opportunities.webp` | `screenshot_2026-12-12_20-03-37.png` | Oportunidades comerciales para emprendedores | (450, 2, 2824, 1536) |
| `collaboration.webp` | `screenshot_2026-12-12_20-13-13.png` | Oferta colaborativa y coordinación entre tres negocios | (450, 2, 2824, 1536) |
| `rewards.webp` | `screenshot_2026-12-12_20-04-12.png` | Sellos y beneficios vecinales | (450, 2, 2824, 1536) |
| `performance.webp` | `screenshot_2026-12-12_20-06-34.png` | Panel de rendimiento comercial | (450, 2, 2824, 1536) |

Las capturas de pantallas internas eliminan la barra lateral fija para ganar espacio de lectura en el video. El recorte de registro conserva el formulario y su distribución en dos columnas. No se añadieron textos, métricas ni contenido ajenos a las capturas.

## Tipografías

El prototipo declara Manrope, Fraunces y Source Sans 3 mediante importación de Google Fonts en `src/styles.css`. No se encontraron archivos locales de esas familias en el sistema y no se descargó nada. Por eso no se incluyen fuentes copiadas en este paquete; Remotion puede usar las instaladas localmente o una alternativa configurada en la composición.

## Límite de interpretación

`PRODUCT.md` describe la aplicación como prototipo visual con datos locales de muestra, sin backend ni operaciones reales. Los nombres, precios, puntuaciones, pedidos y cifras que se ven en estas interfaces son demostrativos; no se deben narrar ni rotular como resultados reales del emprendimiento.
