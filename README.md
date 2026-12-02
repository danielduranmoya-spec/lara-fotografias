# Lara Fotografías · web

Web estática (HTML + CSS + JS, sin dependencias ni build) para Lara Fotografías:
sesiones **newborn, maternidad, estudio y smash cake**.

El diseño sale de los destacados de Instagram de [@_larafotografias_](https://www.instagram.com/_larafotografias_/):
fondo carbón, círculos de acuarela rosa empolvado con aro gris, ilustraciones de línea fina en tinta
y rótulos en serif versalita con mucho espaciado.

- Tipografías: Cormorant Garamond (titulares), Cormorant SC (rótulos), Jost (texto).
- Ilustraciones de línea dibujadas en SVG dentro de `index.html` (`#g-newborn`, `#g-maternidad`, `#g-estudio`, `#g-smash`).
- La textura de acuarela es un filtro SVG (`#watercolor`).

## Ver en local

Abre `index.html` en el navegador, o:

```bash
python3 -m http.server 8000
```

## Fotos y contenidos

Las fotos de `assets/fotos/` y los textos (Almendralejo, tipos de sesión, Navidad 2026)
salen del Instagram de Lara. Las fotos están reducidas a 1600 px y comprimidas para web.

## Pendiente antes de publicar

- **Foto de maternidad.** En el Instagram no había ninguna reciente; la sección muestra la
  ilustración de línea hasta que haya una (bloque `.placeholder` en `#maternidad`).
- **Correo de contacto.** Rellena `CONTACT_EMAIL` en `script.js`; el formulario abrirá el
  correo con la consulta redactada. Mientras esté vacío, invita a escribir por Instagram.
- **Datos de contacto.** Sustituye `[correo electrónico pendiente]` y la dirección exacta del estudio.

## Publicar

Al ser estática, funciona tal cual en GitHub Pages (Settings → Pages → rama `main`, carpeta raíz),
Netlify o Vercel.
