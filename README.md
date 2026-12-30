# Chino Técnico con Fede (web)

Landing page para [@chinotecnicoconfede](https://www.instagram.com/chinotecnicoconfede), un proyecto que enseña chino mandarín para perfiles técnicos.

**Stack:** Vite, React 18, TypeScript y Tailwind CSS v4. Sin backend.

## Scripts
```bash
npm install
npm run dev        # desarrollo
npm run build      # typecheck + build en dist/
npm run preview    # servir el build
```

## Estructura
- `src/components/`: una sección por componente.
- `src/data/`: textos, vocabulario, redes y recursos (se edita sin tocar componentes).
- `src/index.css`: tokens de marca (`@theme`) y utilidades propias.
- `public/recursos/`: PDFs descargables.

## Contenido
- Redes: `src/data/site.ts`.
- Recursos gratis: agregar un objeto en `src/data/resources.ts`. Si la lista queda vacía, la sección no se muestra.

## Deploy
Netlify o Cloudflare Pages: comando `npm run build`, carpeta `dist`.

## Flujo de trabajo
Ramas cortas, commits convencionales (`feat:`, `fix:`, `chore:`) y PR con la plantilla de `.github/`.

## Próximas fases
Dominio propio, newsletter y cursos.
