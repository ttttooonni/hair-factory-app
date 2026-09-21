# HAIR FACTORY · PWA

PWA estática para **Hair Factory Peluquería**, preparada para publicación directa en **GitHub Pages**.

## Objetivo

Una experiencia móvil rápida y sencilla: descubrir estilos, consultar servicios, reservar, llegar al local, llamar, escribir por WhatsApp y valorar el negocio en Google.

## Estructura

- `index.html` — interfaz y contenido.
- `styles.css` — diseño responsive.
- `app.js` — datos del negocio, estilos y comportamiento.
- `manifest.webmanifest` — instalación como PWA.
- `sw.js` — caché offline básica.
- `assets/logo.png` — identidad proporcionada para el proyecto.
- `assets/styles/` — ilustraciones vectoriales de referencia de estilos.
- `404.html` — página de error compatible con Pages.
- `robots.txt` — acceso de rastreo.

## Actualización del cliente

En producción, los datos variables están concentrados al principio de `app.js`, dentro de `business`:

- teléfono
- WhatsApp
- Google Maps
- enlace directo para valorar en Google
- reserva de cita
- Instagram
- dirección
- horarios
- servicios y precios

No es necesario modificar la estructura visual para cambiar estos datos.

### Fotos reales

Las ilustraciones SVG de `assets/styles/` son una base ligera y editable. Para la versión final conviene sustituirlas por fotografías reales autorizadas por el establecimiento, manteniendo los mismos nombres de archivo o actualizando las rutas en `styles` dentro de `app.js`.

## GitHub Pages

No requiere Node, npm, framework ni proceso de compilación.

1. Subir el contenido del proyecto a un repositorio.
2. En GitHub: **Settings → Pages**.
3. Seleccionar **Deploy from a branch**.
4. Elegir `main` y `/ (root)`.
5. Guardar.
6. Esperar a que GitHub Pages publique el sitio.

La aplicación usa rutas relativas (`./`) para funcionar también cuando Pages publica el repositorio bajo una subruta.

## Seguridad y privacidad

- No se almacenan contraseñas.
- No se incluyen claves API.
- No se envían datos a un backend propio.
- Los enlaces de Google Maps, Google, WhatsApp e Instagram son externos.
- La reserva se deriva al canal que configure el negocio.
- La información de seguridad mostrada en la PWA es informativa y debe adaptarse a los procedimientos reales del establecimiento.

## Antes de publicar

- [ ] Completar todos los datos de `business`.
- [ ] Añadir enlace real de Maps.
- [ ] Añadir enlace directo de reseñas de Google.
- [ ] Añadir teléfono y WhatsApp.
- [ ] Añadir sistema/enlace real de reservas.
- [ ] Confirmar dirección y horarios.
- [ ] Sustituir ilustraciones por fotografías autorizadas.
- [ ] Comprobar textos, precios y servicios con el cliente.
- [ ] Probar la PWA en Android y escritorio.
- [ ] Probar todos los enlaces.
- [ ] Comprobar instalación y navegación offline.
- [ ] Revisar el Perfil de Empresa de Google antes de publicar cambios.

---

**Proyecto y documentación:** ttttooonni  
**Estado:** V1 técnica auditada · datos de cliente pendientes de validación  
**Última revisión:** 16/09/2026

## Auditoría V1

Se revisaron rutas relativas, sintaxis JavaScript, manifiesto, Service Worker, recursos locales, navegación móvil y compatibilidad con GitHub Pages. Se corrigió la navegación del menú lateral para utilizar un elemento `dialog`, se añadieron iconos PWA reales de 192 y 512 px y se amplió la caché offline para incluir los estilos.

### Criterio de publicación

El repositorio puede publicarse como sitio estático. Antes de entregarlo al negocio hay que sustituir los datos de ejemplo y las ilustraciones de referencia por información y fotografías autorizadas.

**Proyecto y documentación:** ttttooonni


## V4 · catálogo visual
- Dirección actualizada: Calle Brasil, 4 · El Tablero · San Bartolomé de Tirajana.
- 10 referencias visuales de corte y 8 de barba.
- Las imágenes son referencias generadas, no trabajos reales.
- Logo oficial: `assets/logo.png`, conservado sin sustituir.
- Reserva y contacto por WhatsApp: 674 96 09 50.
