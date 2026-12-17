# Altech Accessibility Kit

Widget de accesibilidad de Altech Web Design Inc. Es un solo archivo, sin dependencias.

## Instalación

Pega esto antes de `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/AltechWebDesign/altech-a11y@1/dist/altech-a11y.min.js" defer></script>
```

## Configuración opcional por sitio

Pon esta línea **antes** del script:

```html
<script>
  window.ALTECH_A11Y = {
    contactEmail: "info@cliente.com",   // se muestra en el panel
    statementUrl: "/accessibility",     // enlace a la declaración de accesibilidad
    position: "right",                  // "right" o "left" (centrado vertical)
    color: "#1a4fd8"                    // color del botón
  };
</script>
```

## Qué incluye

- Botón flotante con estas opciones: tamaño de texto, alto contraste, subrayar enlaces, fuente legible, espaciado de texto y detener animaciones. Cada visitante tiene sus preferencias guardadas en su navegador.
- Enlace "Saltar al contenido", foco visible y respeto de la opción "reducir movimiento" del sistema.
- Corrige títulos de iframes, avisa de los enlaces que abren en una pestaña nueva y añade `lang` si falta. Funciona también en sitios React o SPA.
- Auditoría en consola: añade `?a11y-audit` a la URL.

Importante: este script ayuda a la accesibilidad, pero no hace por sí solo que un sitio cumpla con ADA o WCAG.

## Versiones

Para publicar cambios, crea una etiqueta nueva (por ejemplo `v1.0.1`). La URL `@1` se actualiza sola con cualquier versión 1.x.
