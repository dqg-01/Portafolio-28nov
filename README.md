# Portafolio personal

Portafolio centrado en tu historia, trayectoria e intereses (no solo en desarrollo web), creado con **HTML, CSS y JavaScript**. La información de las tarjetas se muestra directamente a simple vista, y [SweetAlert2](https://sweetalert2.github.io/) se usa para las alertas del formulario y del cambio de tema.

## Archivos

- `index.html`: estructura y contenido (inicio, sobre mí, trayectoria, intereses y contacto).
- `styles.css`: diseño responsive, tema claro/oscuro y animaciones.
- `script.js`: interacciones (efecto máquina de escribir, validación del formulario, tema, etc.).

## Cómo verlo

Abre `index.html` en tu navegador. Si prefieres un servidor local:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

> SweetAlert2 se carga desde CDN, por lo que necesitas conexión para ver las alertas. Sin conexión, el sitio sigue funcionando y usa el `alert()` del navegador como respaldo.

## Personalización

1. **Datos personales:** edita `index.html` (nombre, `TN` del avatar, correo, ciudad y redes sociales).
2. **Tu historia:** edita directamente los párrafos de la sección «Sobre mí» en `index.html`.
3. **Trayectoria e intereses:** modifica el texto de las tarjetas en `index.html`; todo se muestra sin botones ni ventanas emergentes.
4. **Colores:** cambia `--accent` y `--accent-2` al inicio de `styles.css`.
5. **Contacto:** actualiza el correo y los datos de contacto en `index.html`.
