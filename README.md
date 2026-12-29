# Invitación de boda

Web de invitación de boda con estética de papelería: capas de papel troquelado,
relieve, sombras reales y transiciones al abrir y al deslizar.

## Qué incluye

- **Portada**: dos puertas de papel con marco ovalado que se abren en 3D y dejan ver la casona y el jardín.
- **Cuenta regresiva** dentro de una corona de rosas.
- **Ventana para raspar** que descubre una foto.
- **Nuestra historia** en los escalones de una escalera.
- **El día**, **El lugar**, **Cómo llegar** (cartel de caminos), **Dónde hospedarse** y **Confirmación**.

## Cómo editar

Todo el contenido (nombres, fecha, lugar, textos, enlaces) está en `js/config.js`.
La foto de la ventana es `assets/foto-pareja.svg` (provisoria): se reemplaza
cambiando `photo` en la configuración.

## Cómo verla

Es un sitio estático, sin dependencias ni compilación:

```
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.

## Estructura

- `index.html`: estructura de las secciones
- `css/styles.css`: papel, relieves y animaciones
- `js/art.js`: ilustraciones generadas en SVG
- `js/main.js`: apertura, cuenta regresiva, raspado y aparición al deslizar
- `assets/fonts`: Cormorant Garamond (licencia SIL OFL)
