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

## Datos de prueba (cambiar antes de publicar)

- Email `hola@ejemplo.com` (en `index.html` y en `CONTACT_EMAIL` de `script.js`).
- Dirección `Calle Ejemplo 12, 06200 Almendralejo` y teléfono `600 000 000` en la sección de contacto.
- La sesión de Maternidad usa la foto de mamá con bebé hasta tener una foto de embarazo.

## Publicar

Al ser estática, funciona tal cual en GitHub Pages (Settings → Pages → rama `main`, carpeta raíz),
Netlify o Vercel.
