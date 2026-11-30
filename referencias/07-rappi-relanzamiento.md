# Referencia 7 — Relanzamiento de la app Rappi (61 s, 9:16, 24 fps)

Subida por Luis (30/11/2026) para el tramo "app abierta" de Mentora: **nada estático, todo con
zooms, deslizamientos y movimiento**.

## Recursos y técnicas (cuadro a cuadro)
| Técnica | Cómo se ve | Cómo recrearla |
|---|---|---|
| **Palabra + foto enmascarada** | "más social", "más rápido", "más ofertas": la palabra grande blanca sobre una foto dentro de un rectángulo redondeado que crece desde el centro | Contenedor con `borderRadius` que escala 0.6→1 + foto con push-in; texto por máscara |
| **Explosión de UI** | El teléfono se desarma: tarjetas de la interfaz salen volando alrededor (en capas, con sombra) y vuelven a encajar | Recortes de las pantallas reales (`Piece`) con posiciones de origen dentro del teléfono → posiciones sueltas, `spring` escalonado |
| **Zoom a sección** | La cámara entra desde el teléfono a una sección de la UI que llena el cuadro (sin marco), y la recorre | Escala 1 → 3 sobre el punto de la sección + crossfade al recorte a sangre |
| **Carrusel horizontal** | Tarjetas (influencers, tiendas) se deslizan de derecha a izquierda, la siguiente asoma | Fila de recortes con `translateX` continuo y desenfoque de movimiento |
| **Objetos orbitando** | Íconos de productos (palta, shampoo, helado) flotan alrededor del teléfono en pastillas blancas | Pastillas con ícono + texto en órbita lenta y parallax |
| **Patrón de etiquetas** | Fondo lleno de etiquetas "60% off / 75% off / 80% off" desplazándose; el teléfono al centro | Grilla de chips con `translateX` alterno por fila |
| **Teléfono inclinado** | El celular gira levemente (rotateY/Z) mientras sube o baja | `perspective` + rotación suave |
| **Tab bar → reveal** | La barra inferior aislada, un botón "Seleccionadas con IA" se ilumina y su color inunda el cuadro | Recorte de la tab bar + flood del color de marca |
| **Mano sosteniendo el teléfono** | Cierre: mano real con el teléfono, el logo en pantalla y luego la app | Foto de mano con pantalla compuesta (pedir foto o usar el celular 3D) |
| **Fondo** | Blanco casi siempre; el color de marca solo en los golpes | — |
| **Ritmo** | Un cambio cada ~1.5–3 s, cortes y transformaciones en el beat | Mapa de beats |
