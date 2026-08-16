# 🎙️ Fanáticos de la Música — Sitio Web

Sitio web del programa de radio *Fanáticos de la Música* de Cabimas, Zulia (Venezuela). One-page con reproductor en vivo, directorio de anunciantes locales y formulario de pauta publicitaria.

## Stack

- **Astro 6** (SSR con adapter de Netlify) + React 19 islands
- **Tailwind CSS 4** con paleta de marca personalizada
- **react-hook-form + zod** para el formulario de contacto
- **Resend** para el envío de correos desde `/api/contact`
- PWA (manifest + service worker) con caché offline del app shell

## Requisitos

- Node.js ≥ 22.12

## Configuración

1. Instala dependencias:

   ```sh
   npm install
   ```

2. Copia las variables de entorno:

   ```sh
   cp .env.example .env.local
   ```

   Llena los valores (usa una API key real de [Resend](https://resend.com) en producción).

3. Levanta el servidor de desarrollo:

   ```sh
   npm run dev
   ```

## Comandos

| Comando                | Acción                                  |
| :--------------------- | :-------------------------------------- |
| `npm run dev`          | Servidor de desarrollo en `localhost:4321` |
| `npm run build`        | Build de producción en `./dist/`        |
| `npm run preview`      | Previsualiza el build localmente        |
| `npm run check`        | Type-check de todo el proyecto (`astro check`) |
| `npm run format`       | Formatea el código con Prettier         |
| `npm run format:check` | Verifica el formato sin modificarlo     |

## Estructura

```
src/
├── assets/            # Imágenes procesadas por astro:assets
├── components/        # (En desuso) componentes raíz
├── data/              # Datos estáticos (anunciantes)
├── domain/            # Schemas Zod y tipos de dominio
├── infrastructure/    # (Reservado) servicios externos
├── layouts/           # Layout HTML base con SEO
├── pages/             # Rutas y API routes (/api/contact)
├── presentation/      # Componentes UI, secciones y layouts visuales
├── styles/            # CSS global + tokens Tailwind
└── utils/             # Utilidades (cálculo de horarios)
```

## Despliegue

El proyecto se despliega en **Netlify** (función serverless vía `@astrojs/netlify`). Configura las variables de entorno `RESEND_API_KEY`, `EMAIL_TO` y opcionalmente `EMAIL_FROM` en el dashboard de Netlify.

## Páginas de referencia

- **Paleta de colores:** `contexto/paleta_colores.md`
- **Plantilla para recolectar datos de anunciantes:** `plantilla_anunciantes.txt`
- **Mejoras propuestas de UI/UX:** `mejoras_ui_ux_anunciantes.md`