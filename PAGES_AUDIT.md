# Auditoría técnica · Hair Factory PWA

**Revisión:** ttttooonni · 16/09/2026

## Resultado

**APTA PARA PUBLICACIÓN EN GITHUB PAGES**, como sitio estático, después de completar los datos reales del cliente.

## Comprobaciones realizadas

- HTML con `lang="es"`, viewport móvil y rutas relativas.
- CSS responsive con versión específica para pantallas pequeñas.
- JavaScript sin dependencias externas y comprobación de sintaxis con Node.
- Manifest JSON válido con `name`, `short_name`, `start_url`, `scope`, `display` e iconos de 192/512 px.
- Service Worker registrado con ruta relativa, compatible con publicación bajo subruta de GitHub Pages.
- Caché offline ampliada para incluir HTML, CSS, JS, manifest, logo, iconos y recursos de estilos.
- `404.html` y `robots.txt` presentes.
- Recursos locales referenciados por HTML/manifest comprobados.
- Menú lateral corregido para usar `dialog`; la versión anterior intentaba ejecutar `showModal()` sobre un `div`.
- Enlaces externos preparados para Maps, Google Reviews, teléfono, WhatsApp, Instagram y reservas.
- Los datos variables están concentrados en `business` dentro de `app.js`.
- No hay API keys, contraseñas ni secretos en el proyecto.

## Puntos pendientes antes de producción

1. Completar teléfono, WhatsApp, dirección y horarios.
2. Añadir URL real de Google Maps.
3. Añadir enlace directo de reseñas de Google.
4. Añadir enlace/sistema real de reservas.
5. Añadir Instagram y otros canales que el cliente confirme.
6. Sustituir las ilustraciones SVG de estilos por fotografías reales autorizadas.
7. Confirmar nombres, descripciones y precios de los servicios.
8. Revisar textos de seguridad y privacidad con la operativa real del establecimiento.
9. Publicar en GitHub Pages y probar la URL HTTPS final en Android y escritorio.
10. Ejecutar Lighthouse después de publicar y revisar accesibilidad, rendimiento, SEO y PWA.

## Nota sobre instalación

La instalación PWA depende también del navegador y del contexto HTTPS. GitHub Pages proporciona HTTPS para el sitio publicado. El botón interno de instalación utiliza `beforeinstallprompt` cuando el navegador lo admite; en otros navegadores se mantiene la instalación desde el menú del navegador.

## Criterio de entrega

No se considera producción hasta que los datos del negocio y los enlaces de Google estén verificados con el cliente.
