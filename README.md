# Porfolio Agustín Hofmann

Book de modelo de Agustín Hofmann. Es un libro que se hojea en 3D (en el celu las páginas van una abajo de la otra).

Hecho con Vite + React + TypeScript, el efecto es todo CSS 3D + transiciones, sin librerías.

## Correrlo

```
npm install
npm run dev
```

## Deploy

Está en Vercel. Se importa el repo desde vercel.com/new, detecta Vite solo (igual está en `vercel.json`) y cada push a `main` se deploya.

## Cambiar fotos o textos

Todo está en `src/contenido.ts`. Es la lista de páginas en orden, las hojas y los números de página se arman solos.

Para agregar una foto la copiás en `public/fotos/` y agregás una entrada así:

```ts
{
  tipo: 'placa',
  nombre: 'Noche',
  pie: 'Campera de cuero, pantalón blanco a rayas',
  foto: { src: '/fotos/f4.webp', ancho: 1064, alto: 1400, alt: '...', encuadre: '50% 35%' },
},
```

`encuadre` es opcional, sirve para mover el recorte de la foto (como `object-position`).

## Controles

- Click en la mitad izquierda / derecha del libro
- Botones Anterior / Siguiente
- Flechas ← →
