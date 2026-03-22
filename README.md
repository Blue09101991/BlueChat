# BlueChat

Real-time web chat (WhatsApp / Telegram–style MVP): **React + Vite** UI, **Express + Socket.IO** API, **PostgreSQL** via **Prisma**. Product name in the UI: **BlueChat**.

## Features

- Register / login (JWT)
- **Profile settings** (display name, bio, avatar URL) at `/app/settings`
- User search by username
- Direct conversations (find-or-create)
- Live messaging over WebSockets
- Responsive UI using **your photos** from repository root `public/images/` (see `apps/web/src/lib/brandImages.ts`)

## Prerequisites

- Node.js 20+
- Docker (for local PostgreSQL), or any PostgreSQL 16 instance
- npm (or pnpm/yarn if you adapt commands)

## Quick start

1. **Start PostgreSQL**

   ```bash
   docker compose up -d postgres
   ```

2. **Server environment**

   ```bash
   cp apps/server/.env.example apps/server/.env
   # Edit JWT_SECRET for anything beyond local dev
   ```

3. **Install dependencies** (from repo root)

   ```bash
   npm install
   ```

4. **Database migrations + Prisma client**

   ```bash
   cd apps/server && npx prisma generate && npx prisma migrate deploy && cd ../..
   ```

5. **Run app** (API on `:3001`, web on `:5173`)

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173). Register two users (e.g. two browsers) and use **New** → search username → chat.

### Login fails / Prisma `P2022` (column does not exist)

The API expects columns such as `display_name` on `users`. If you pulled new code but did not migrate the database, login can crash and Vite may show `socket hang up`. Fix:

```bash
cd apps/server && npx prisma migrate deploy && npx prisma generate
```

Then restart `npm run dev`.

## Scripts

| Command        | Description                          |
|----------------|--------------------------------------|
| `npm run dev`  | API + Vite dev server with proxy     |
| `npm run db:up`| Start Postgres via Docker Compose    |
| `npm run db:migrate` | `prisma migrate dev` (server pkg) |
| `npm run build`| Build server (`tsc`) + web (`vite build`) |

## Deploy notes

- Run `npx prisma migrate deploy` against production `DATABASE_URL`.
- Set a strong `JWT_SECRET`.
- Terminate TLS at **Nginx** or **Caddy**; proxy `/api` and **WebSocket** upgrades for `/socket.io` to the Node process.
- Serve `apps/web/dist` as static files, or use a CDN; ensure the browser can reach the same host (or configure `io(SERVER_URL, { path: '/socket.io', auth: { token } })` if the API is on another origin).

## Project layout

- `apps/web` — Vite + React + Tailwind
- `apps/server` — Express REST + Socket.IO
- `docs/PROJECT_PLAN.md` — roadmap and deployment checklist
