# CQHK · Radioafición en Colombia

Sitio educativo y modular sobre radioafición en Colombia, pensado para quienes empiezan.

**CQ** es el llamado general en radio ("¿alguien me escucha?") y **HK** es el prefijo de Colombia. _CQ HK_ es un llamado a las estaciones colombianas.

## Módulos (en construcción)

1. ¿Qué es la radioafición?
2. Indicativos
3. Licencia en Colombia
4. Lenguaje de radio
5. Bandas y frecuencias
6. Tu primer equipo
7. Tu primer QSO
8. Emergencias

Sitio estático publicado con GitHub Pages en https://jmtamayo.github.io/cqhk/.

## Stack

- **React 19 + TypeScript** con **React Router 8** en modo framework, pre-renderizado (sin servidor).
- **Vite 8** para compilar.
- **Tailwind CSS v4** para estilos. Los tokens de diseño están en `app/app.css`.
- **Biome** para lint y formato.

## Desarrollo

Requiere Node 22 o superior (ver `.nvmrc`).

```bash
npm install
npm run dev        # servidor local con recarga en vivo
npm run lint       # revisar estilo y errores
npm run format     # corregir formato automáticamente
npm run typecheck  # revisar tipos
npm run build      # compilar a build/client
npm run preview    # ver la versión compilada en http://localhost:4173/cqhk/
```

## Estructura

```
app/
├── root.tsx            layout general (encabezado, pie, página de error)
├── routes.ts           lista de rutas
├── routes/             una página por ruta
├── components/         componentes compartidos
└── config/             datos del sitio y lista de módulos
scripts/postbuild.mjs   ajusta la salida para GitHub Pages
.github/workflows/      CI en cada PR y publicación al mezclar a main
```

## Cómo contribuir

`main` está protegida: todo cambio entra por pull request, con squash merge.

73
