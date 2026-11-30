# Referencia 6 — "Crave" (made by Ferrifex): anuncio de app tipo chat con IA

Video subido por Luis (30/11/2026) como estilo para el video de **Mentora** (British House).

| Dato | Valor |
|---|---|
| Duración | 14.8 s · 30 fps · 9:16 (576×1024) |
| Cortes duros | ninguno: toda es una toma continua de transformaciones |
| Audio | −14.4 LUFS, música + efectos de interfaz (tecleo, envío, whoosh, "ding") |
| Paleta | blanco roto + negro + **un solo acento** (lima #c8ec50) + azul del botón de enviar |
| Tipografía | sans neutra (tipo SF/Inter), pesos medios; final con serif display ("Crave") |

## Estructura beat a beat
| Tiempo | Qué pasa | Cómo está hecho |
|---|---|---|
| 0–3 s | Fondo blanco. Título "What are you craving?" + subtítulo gris. Un **input de chat** con borde de **brillo arcoíris animado** (glow tipo Apple Intelligence). Se **teclea** el mensaje letra por letra con cursor. | Typewriter; glow = gradiente cónico girando + blur detrás del input |
| 3–3.6 s | El cursor del mouse presiona **enviar** (botón azul). El texto del input se convierte en **burbuja lima**; el botón azul se vuelve un **círculo** que sale hacia arriba. | Morph input → burbuja; el botón se suelta como forma |
| 3.6–5.5 s | La cámara se aleja: todo está **dentro de un iPhone** (pantalla de la app "Crave"). Aparece "Finding something for you…" con una **animación de carga de marca** (bolitas de colores cayendo en un wok). | Pull-back; el teléfono aparece alrededor de la pantalla |
| 5.5–8 s | **Flood lima** desde abajo: el fondo se vuelve lima, la burbuja queda arriba y un **carrusel de tarjetas de comida** desliza rápido con desenfoque de movimiento, frena en "Fire Noodles". | Flood + carrusel con motion blur |
| 8–10.5 s | La tarjeta vuelve **dentro del chat** del iPhone: respuesta de la IA "Found it…", "Want me to order it for you?" y botones **Order now / More options**. El cursor hace clic en Order now → **spinner** en el botón. | Respuesta en cascada; botón con estado de carga |
| 10.5–11.5 s | Zoom al botón: un **círculo negro** crece y llena el cuadro con "✓ Ordered". | Flood negro desde el botón (forma sale del elemento clicado) |
| 11.5–13.5 s | Sobre negro: "You were craving noodles. / Now it's on the way." (texto que se escribe/sube) + una **línea lima que dibuja la ruta** del delivery hasta un pin. | Texto por máscara; trazo SVG animado |
| 13.5–14.8 s | Créditos "made by FERRIFEX" y cierre con el wordmark **"Crave"** en serif. | Fade corto del wordmark |

## Qué lo hace atractivo
1. **Historia de usuario real en 15 s:** necesidad → pregunta → la app resuelve → acción → resultado.
2. **Toma continua:** el input se vuelve burbuja, el botón se vuelve círculo, el botón "Order" se vuelve el flood negro.
3. **Interfaz creíble y simple:** iOS limpio, una sola acción por momento, cursor real.
4. **Un solo color de acento** que marca la marca (lima) y floods de ese color en los momentos clave.
5. **Momento "magia":** el glow arcoíris del input (sensación de IA) y la animación de carga con personalidad.
6. **Cierre emocional en texto grande** y wordmark.

## Cómo recrearlo en Remotion
- Glow IA: `conic-gradient` girando con `filter: blur()` detrás de un input redondeado.
- Typewriter por cuadro; cursor de macOS (componente `Cursor`).
- iPhone: el `Phone3D` (Three.js) o un frame iOS plano 2D bien construido (en la referencia es 2D frontal).
- Floods: círculo que crece desde el elemento clicado y sobrepasa las esquinas (~0.3 s).
- Carrusel con desenfoque de movimiento proporcional a la velocidad.
- Ruta: `path` SVG con `strokeDashoffset`.
