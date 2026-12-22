# ANMUAR — Web Platform, Vinyl Catalogue & Sonic Archive

Plataforma web full-stack para **ANMUAR** (*Animals · Music · Art*), diseñada bajo un sistema editorial monocromático con visos y líneas finas de 1px, reproductor de audio persistente unificado (previews directos + SoundCloud Widget API sin embed naranja), CMS editorial en **Sanity v3**, inventario/pedidos atómicos en **Supabase (PostgreSQL)** y pagos con **Stripe Checkout + Webhooks**.

---

## Arquitectura & Stack

- **Frontend:** Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 (tokens semánticos en `src/app/globals.css`).
- **Sistema cromático:** ~95% superficie monocroma (negro mate `#0A0A0A` en Home/`#spaces`/`#studio`/`#care`/`#contact` y contraste claro de archivo `#F4F3EF` en `#records`). Los 5 acentos (`cobalt`, `ochre`, `crimson`, `emerald`, `magenta`) se aplican exclusivamente como líneas de 1px, micro-bordes hover/active, puntos de estado de 6px y el hilo cromático degradado de 1px bajo la navegación y sobre el reproductor inferior.
- **Audio Engine Persistente:** `PersistentAudioPlayer` + `SoundCloudBridge` montados en el layout raíz (`src/app/layout.tsx` vía `src/components/Providers.tsx`). Soporta previews directos (`.mp3`/`.wav`) y streams de SoundCloud controlados por SoundCloud Widget API, cola de reproducción, scrubber interactivo y atajo de teclado `Space`.
- **Editorial CMS:** Sanity v3 embebido en `/studio-cms`, esquemas tipados (`record`, `space`, `studioProject`, `careGuide`, `siteSettings`) y revalidación ISR por webhook en `POST /api/revalidate`.
- **Inventario & Pedidos Transaccionales:** Supabase PostgreSQL (`inventory`, `orders`, `order_items`, `contact_messages`), Row Level Security (lectura pública solo de `inventory`) y RPC atómica `decrement_stock_atomic` con bloqueo `FOR UPDATE` contra sobreventa.
- **Pagos:** Stripe Checkout (`POST /api/checkout`) con validación server-side de precios y stock contra Supabase + Webhook idempotente (`POST /api/webhooks/stripe`).

---

## Estructura del Repositorio

```text
├── public/
│   ├── artworks/              # Obras circulares (anmuar1..3.svg), portadas ANM-047..052 y hero-poster.svg
│   └── audio/                 # Previews de audio electrónicos (.wav) para escucha inmediata local
├── sanity/
│   ├── lib/                   # client.ts, image.ts, queries.ts (GROQ tipado con soundcloudUrl y accentColor)
│   ├── schemas/               # record.ts, space.ts, studioProject.ts, careGuide.ts, siteSettings.ts
│   └── sanity.config.ts
├── supabase/
│   ├── migrations/001_initial_schema.sql   # Tablas, índices, RLS, decrement_stock_atomic & restock_order_atomic
│   └── seed.sql                            # Stock inicial alineado con ANM-047..ANM-052
├── scripts/
│   └── generate-assets.mjs    # Generador reproducible de portadas SVG y previews de audio WAV
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/route.ts           # POST: valida stock/precios en Supabase y crea Stripe Session
│   │   │   ├── contact/route.ts            # POST: Zod + rate-limit + Supabase + hook Resend
│   │   │   ├── inventory/route.ts          # GET: lectura de inventario
│   │   │   ├── revalidate/route.ts         # POST: webhook ISR de Sanity
│   │   │   ├── soundcloud/feed/route.ts    # GET: sync & caché horario de soundcloud.com/anmuar-records
│   │   │   └── webhooks/stripe/route.ts    # POST: verificación de firma + procesamiento idempotente
│   │   ├── checkout/success/page.tsx
│   │   ├── checkout/cancel/page.tsx
│   │   ├── studio-cms/[[...tool]]/page.tsx # Sanity Studio embebido
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CareSection.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── ContactForm.tsx
│   │   ├── HeroVideo.tsx
│   │   ├── PersistentAudioPlayer.tsx
│   │   ├── Providers.tsx
│   │   ├── RecordDrawer.tsx
│   │   ├── RecordGrid.tsx
│   │   ├── RecordsSection.tsx
│   │   ├── SectionNav.tsx
│   │   ├── SoundCloudArchive.tsx
│   │   ├── SoundCloudBridge.tsx
│   │   ├── SpacesSection.tsx
│   │   └── StudioSection.tsx
│   ├── context/               # AudioContext.tsx & CartContext.tsx
│   ├── data/seed.ts           # Datos seed realistas (#records, SoundCloud, #spaces, #studio, #care)
│   ├── lib/                   # accents.ts, catalog.ts, format.ts, rate-limit.ts, stripe.ts, supabase.ts
│   └── types/anmuar.ts
└── .env.example
```

---

## 1. Desarrollo Local

```bash
# 1. Instalar dependencias
npm install --legacy-peer-deps

# 2. Copiar variables de entorno
cp .env.example .env.local

# 3. (Opcional) Regenerar assets SVG y previews WAV locales
node scripts/generate-assets.mjs

# 4. Arrancar servidor de desarrollo
npm run dev
```

La web funciona de inmediato con datos seed y previews de audio locales incluso antes de conectar claves de Sanity, Supabase o Stripe.

---

## 2. Configuración de Supabase (SQL + RLS + RPC)

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. Abre el **SQL Editor** y ejecuta en orden:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/seed.sql`
3. Verifica en **Authentication → Policies** que:
   - `inventory` tiene RLS habilitado con política `inventory_public_read` (`SELECT` para `anon` y `authenticated`).
   - `orders`, `order_items` y `contact_messages` tienen RLS habilitado **sin políticas públicas** (solo accesibles desde el servidor mediante `SUPABASE_SERVICE_ROLE_KEY`).
4. Añade `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` en `.env.local` y en Vercel.

---

## 3. Configuración de Sanity v3 + Webhook ISR

1. Crea un proyecto en [Sanity](https://www.sanity.io/manage) con dataset `production`.
2. Añade `http://localhost:3000` y `https://anmuar.com` en **API → CORS origins** (marcando *Allow credentials*).
3. Configura en `.env.local`:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET=production`
   - `SANITY_API_READ_TOKEN` (token Viewer)
   - `SANITY_REVALIDATE_SECRET` (cadena aleatoria de 32+ caracteres)
4. Accede al CMS embebido en `/studio-cms`.
5. Crea un **Sanity Webhook** apuntando a:
   - URL: `https://anmuar.com/api/revalidate`
   - Trigger: `Create`, `Update`, `Delete`
   - Header: `x-sanity-secret: <SANITY_REVALIDATE_SECRET>`
   - Projection: `{ "_type": _type }`

---

## 4. Stripe Checkout & Webhooks (Local y Producción)

### A. Prueba en Local con Stripe CLI

```bash
# 1. Iniciar sesión en Stripe CLI
stripe login

# 2. Reenviar eventos al webhook local de Next.js
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copia el secreto `whsec_...` que imprime Stripe CLI y colócalo en `.env.local` como `STRIPE_WEBHOOK_SECRET`.

Para simular un pago completado o reembolso:
```bash
stripe trigger checkout.session.completed
stripe trigger charge.refunded
```

### B. Configuración en Producción (Stripe Dashboard)

1. Ve a **Developers → Webhooks → Add endpoint**.
2. Endpoint URL: `https://anmuar.com/api/webhooks/stripe`
3. Selecciona exactamente estos eventos:
   - `checkout.session.completed`
   - `checkout.session.expired`
   - `charge.refunded`
4. Copia el **Signing secret (`whsec_...`)** en las variables de entorno de Vercel (`STRIPE_WEBHOOK_SECRET`).

> **Idempotencia y anti-sobreventa:** `POST /api/webhooks/stripe` comprueba primero si ya existe una fila en `orders` con `stripe_session_id`. Si es un reintento de Stripe, devuelve `200 OK` sin duplicar pedidos ni descontar stock dos veces. En el primer procesamiento ejecuta `decrement_stock_atomic` dentro de PostgreSQL con bloqueo `FOR UPDATE`.

---

## 5. Despliegue en Vercel

1. Sube el repositorio a GitHub / GitLab y conéctalo a **Vercel**.
2. Framework Preset: **Next.js** (build command: `npm run build`, install command: `npm install --legacy-peer-deps`).
3. Carga todas las variables listadas en `.env.example` en **Project Settings → Environment Variables** (incluyendo `NEXT_PUBLIC_SITE_URL=https://anmuar.com`).
4. Despliega y verifica:
   - `GET /` (SSR/ISR + reproductor persistente + navegación de anclas)
   - `GET /api/soundcloud/feed` (caché horario)
   - `GET /api/inventory` (conexión Supabase)
   - `POST /api/checkout` (redirección a Stripe Checkout)
   - `POST /api/contact` (persistencia en `contact_messages` + Resend opcional)
   - `/studio-cms` (Sanity Studio operativo)
