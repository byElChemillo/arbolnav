# Arquitectura — Tarjeta Navideña "Arbolito de Código"

## Diseño
- **Movimiento**: Terminal nocturna de programador — pantalla oscura tipo editor de código, tipografía monoespaciada, brillo de pantalla.
- **Principios**: (1) todo el árbol se dibuja solo con caracteres; (2) movimiento continuo y suave (giro 3D, nieve, fuegos); (3) el mensaje cálido manda sobre el efecto técnico; (4) funciona en celular y computadora sin instalar nada.
- **Color**: Azul noche profundo (#050816) como fondo, verde pino (#2ecc71 / #1db954) para el follaje, dorado (#ffcf56) para estrella, guirnalda y acentos, luces multicolor (rojo, cian, rosa, blanco) como esferas del árbol.
- **Layout**: Una sola columna centrada estilo tarjeta: membrete arriba, escenario del árbol en una "ventana" tipo editor (arbolito.py), título navideño, tarjeta del mensaje con los tres deseos (Salud, Paz, Armonía) y firma del Ing. Anselmo Acosta Viveros.
- **Elementos firma**: árbol 3D de caracteres con guirnalda en espiral y estrella dorada de caracteres; barra de ventana de editor con puntos de semáforo; fuegos artificiales lanzados al tocar/clic en cualquier parte.
- **Interacción**: clic/tap = fuego artificial en ese punto; botones para lanzar fuegos, activar nieve y controlar el giro; membrete editable al tocarlo y logo cargable desde el dispositivo (hasta que se envíe el oficial).
- **Tipografía**: "Dancing Script" para el título festivo, "Inter" para el mensaje, monoespaciada del sistema para el árbol y detalles de código.
- **Esencia**: El detalle de sistemas que se siente como un regalo: técnico por fuera, afectuoso por dentro.

## Implementación
- `index.html` contiene el HTML, CSS y JavaScript. Las imágenes y muestras de audio se sirven desde `site/assets/`. Sin backend ni base de datos.
- Árbol: ~1,400 partículas 3D (follaje, luces, guirnalda, tronco) rotando sobre el eje Y con proyección en perspectiva y sombreado por profundidad; estrella superior tipo bitmap de caracteres con resplandor.
- Fondo: canvas fijo con estrellas titilantes, nieve animada y cohetes de fuegos artificiales con partículas y gravedad.
- Audio: muestras mono reutilizables para el ascenso y el estallido de los cohetes, con un máximo de dos reproducciones simultáneas por muestra. La melodía de campanitas se genera con Web Audio.
- Para la vista previa local, ejecuta `npm run dev` desde `arbolnav` y abre `http://127.0.0.1:8000/`. En PowerShell también puedes ejecutar `npm.cmd run dev`.
