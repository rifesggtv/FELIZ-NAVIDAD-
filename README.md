# Mi pedacito de luna

Descomprime el ZIP y abre `index.html` en un navegador. Toca la luna o **Ver en YouTube** para abrir el [video](https://youtu.be/hQ3ojtLWHK8?si=qev7-T4G_mt2ic1E). Para verlo se necesita conexión a internet y acceso al video en YouTube.

Cada una de las 28 estrellas contiene un mensaje. Para leerlos en orden, toca la estrella de arriba a la izquierda y pulsa **Siguiente** o desliza el texto hacia la izquierda. Un corazón señala los mensajes que ya leíste en ese navegador.

## Publicar en GitHub Pages

1. Entra en tu repositorio o [crea uno](https://github.com/new).
2. Sube el contenido descomprimido a la raíz, incluida la carpeta `arte`. El archivo `index.html` debe quedar en la raíz junto a `cielo.css`, `cielo.js` y `mensajes.js`. Si ya subiste la versión anterior, sustituye los archivos que cambiaron y quita `video/luna.mp4` del repositorio.
3. En **Settings → Pages**, elige **Deploy from a branch**, selecciona la rama con los archivos y la carpeta **/ (root)** y pulsa **Save**.
4. Abre el sitio desde **Visit site** y comprueba que Esthefanny tenga acceso al video antes de enviarle la página.

Cualquier persona que visite una página pública podrá leer los mensajes y ver el enlace de YouTube.

## Cambiar la dedicatoria

- Para cambiar el enlace, edita el atributo `href` del elemento con `id="luna"` en `index.html`.
- Para cambiar las frases, edita `mensajes.js` y conserva los 28 renglones, uno por estrella.
