# Portafolio — monorepo

Estructura final:

```
portfolio/
├── package.json          <- workspaces + scripts orquestadores
├── vercel.json            <- config de deploy (rewrites)
├── scripts/
│   └── build.mjs          <- compila los 4 apps y arma el dist/ final
└── apps/
    ├── home/               <- página principal (React Router, SPA)
    ├── atelier-nomada/      <- caso de estudio 1 (independiente)
    ├── pan-tinta/            <- caso de estudio 2 (independiente)
    └── pixel-forge/          <- caso de estudio 3 (independiente)
```

Cada carpeta en `apps/` es un proyecto Vite 100% independiente: su propio
`package.json`, `index.html`, `tailwind.config.js`, etc. No comparten árbol
de componentes React ni configuración de Tailwind entre sí — evita choques
de estilos. Los 3 casos de estudio **no se modificaron** en su contenido ni
diseño; el único cambio técnico fue agregar `base: '/casos/<slug>/'` en su
`vite.config.ts`, necesario para que sus assets (JS/CSS) resuelvan
correctamente cuando quedan alojados en una subruta en vez de en la raíz.

## Qué se cambió en la página principal

**1. Sección "Portfolio" (`apps/home/src/pages/Portfolio.tsx`)**
Las 3 tarjetas (`StudyCard`) ya tenían el título y tagline correctos de
Atelier Nómada, Pan & Tinta y Pixel Forge — ese diseño es tipo "papel de
cuaderno" y no usa fotos. Lo que fallaba era el enlace, `<Link to="#">`.
Se reemplazó por `<a href>` apuntando a `/casos/atelier-nomada/`,
`/casos/pan-tinta/` y `/casos/pixel-forge/`.

**2. Sección "Proyectos destacados" en Home (`apps/home/src/pages/Home.tsx`)**
Esta es una sección aparte, con tarjetas con foto (`ProjectCard`), que
antes mostraba 3 proyectos ficticios (Cafetería Alba, Plataforma Verde, App
Rutas) leídos desde `src/data/projects.ts`. Se reemplazó ese archivo con
tus 3 casos reales:

- **Atelier Nómada** — categoría UX/UI
- **Pan & Tinta** — categoría Branding
- **Pixel Forge** — categoría Desarrollo web

Cada una con su `href` real a `/casos/<slug>/` (antes el link interno era
`/portfolio/:slug`, que caía en una página placeholder — también corregido)
y con una captura de pantalla real de cada caso de estudio como `cover`
(generadas con Playwright a partir de sus builds reales, en
`apps/home/public/covers/*.jpg`). Si más adelante quieres un screenshot
distinto (otra sección del caso, o uno editado a mano), decime cuál y lo
reemplazo — el `cover` de cada proyecto está en `data/projects.ts`.

Ambas secciones (Home y Portfolio) ahora muestran exclusivamente tus 3
casos reales — ya no queda contenido ficticio en ningún lado relacionado a
"casos".

## Desarrollo local

Instalar todo una sola vez desde la raíz (usa npm workspaces):

```bash
npm install
```

Levantar la página principal (lo normal para trabajar en el día a día):

```bash
npm run dev
```

Este comando corre automáticamente `predev` → `npm run build:casos`, que
compila los 3 casos de estudio una vez, para que el propio servidor de
desarrollo de la home los sirva bajo `/casos/<slug>/` (vía un middleware
en `apps/home/vite.config.ts`). Así **los enlaces funcionan igual en
`npm run dev` que en producción** — antes esto no pasaba porque el
servidor de dev solo conocía la home y `/casos/...` daba 404. Si editas
algo dentro de un caso de estudio, corré `npm run build:casos` de nuevo (o
`npm run dev:atelier-nomada` etc. para trabajar ese proyecto de forma
aislada con hot-reload) y recargá la home.

Levantar un caso de estudio específico con su propio hot-reload:

```bash
npm run dev:atelier-nomada
npm run dev:pan-tinta
npm run dev:pixel-forge
```

Levantar los 4 al mismo tiempo, cada uno en su puerto (home en 5173, los
casos en 5174/5175/5176):

```bash
npm run dev:all
```

## Build de producción

```bash
npm run build
```

Esto ejecuta `scripts/build.mjs`, que:
1. Compila los 4 proyectos (`vite build` en cada uno).
2. Copia `apps/home/dist` → `dist/` (raíz).
3. Copia cada caso de estudio a `dist/casos/<slug>/`.

Resultado final, un solo `dist/` listo para desplegar:

```
dist/
├── index.html              <- home
├── assets/...
├── _redirects               <- reglas SPA para Netlify
└── casos/
    ├── atelier-nomada/index.html + assets/
    ├── pan-tinta/index.html + assets/
    └── pixel-forge/index.html + assets/
```

Para previsualizar el build completo en local:

```bash
npx serve dist
```

## Despliegue (Vercel / Netlify)

Todo se despliega como **un solo sitio estático** (no hace falta un server
por cada app, ni proxys). El único detalle a resolver es que la página
principal usa rutas del lado del cliente (React Router: `/sobre-mi`,
`/portfolio`, `/contacto`), así que el hosting necesita un "SPA fallback"
a `index.html` — pero ese fallback **no debe aplicar** a `/casos/*`, porque
esas rutas tienen su propio `index.html` real y no son parte del router de
React de la home.

**Vercel:** usa `vercel.json` (ya incluido en la raíz del repo):
- Build command: `npm run build`
- Output directory: `dist`
- El rewrite excluye explícitamente `/casos/*` para que sirvan sus propios
  archivos en vez de caer en el `index.html` de la home.

**Netlify:**
- Build command: `npm run build`
- Publish directory: `dist`
- El archivo `_redirects` (ya incluido, se copia automáticamente al hacer
  build) da prioridad a `/casos/*` antes del fallback SPA `/* -> /index.html`.

En ambos casos no necesitas configurar nada manual aparte de apuntar el
build command / output directory como se indica arriba — los archivos de
configuración de rewrites ya están en el repo.
