# Kloudspot Crowd Management

Production-ready Next.js App Router frontend baseline for the Kloudspot Crowd Management System.

## Stack

- Next.js App Router with TypeScript in `src/`
- Tailwind CSS with shadcn/ui primitives
- Axios HTTP client
- Zod environment validation
- Recharts and Socket.IO Client installed for future feature work
- Lucide React icons
- ESLint with Next.js core-web-vitals and TypeScript configs

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to verify the setup page.

## Environment

Copy the example file and fill in values as needed:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | REST API base URL. Leave empty until a backend is available. |
| `NEXT_PUBLIC_USE_MOCK_DATA` | `true` enables mock data mode; `false` uses the real API. |

`.env.local` and other environment files are ignored by Git. Never commit credentials.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Structure

```
src/
  app/
  components/
    ui/
    layout/
    dashboard/
    charts/
  services/
  hooks/
  types/
  lib/
  providers/
```

The `dashboard`, `charts`, and `hooks` directories are intentionally empty placeholders. No login or dashboard functionality is implemented yet.
