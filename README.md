# Invitación de boda

Web de invitación de boda con estética de papelería: capas de papel troquelado,
relieve, sombras reales y transiciones al abrir y al deslizar.

## Qué incluye

- **Portada**: dos hojas de papel con marco ovalado calado que se abren en 3D, con luz y sombra, y dejan ver la acuarela de la casona y a los novios caminando.
- **Cuenta regresiva**: corona de rosas que gira al armarse y cuatro medallones.
- **Ventana para raspar**: lámina que se descascara y descubre una foto.
- **Nuestra historia**: escalera que se levanta como libro pop-up, con los años en los escalones.
- **El día**: programa de la jornada.
- **El lugar**: la casona se dibuja a lápiz, se tiñe de acuarela y el rosal crece alrededor.
- **Cómo llegar** (carteles que giran), **Dónde hospedarse** (torre pop-up) y **Confirmación** (sobre lacrado que se abre).

## Cómo editar

Todo el contenido (nombres, fecha, lugar, textos, enlaces) está en `js/config.js`.
Los datos actuales son de ejemplo.

- **Foto**: `assets/img/pareja-foto.webp` es provisoria; se reemplaza cambiando `photo`.
- **Confirmación**: a `rsvp.url` le falta el número de WhatsApp (o el enlace a un formulario).
- **Música** (opcional): poner la ruta de un mp3 en `music`; aparece un botón para silenciarla.

## Cómo verla

Es un sitio estático, sin dependencias ni compilación:

```
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.

## Estructura

- `index.html`: estructura de las secciones
- `css/styles.css`: papel, relieves y animaciones
- `js/main.js`: apertura, cuenta regresiva, raspado y aparición al deslizar
- `assets/img`: ilustraciones y papeles (WebP)
- `assets/fonts`: Cormorant Garamond (licencia SIL OFL)
