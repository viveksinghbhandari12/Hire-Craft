# AI Resume & Cover Letter Generator

A full-stack portfolio app: **React (Vite) + Tailwind**, **Express + MySQL + JWT**, **React Three Fiber** landing page, and **OpenAI** (or **free mock mode** when no API key is set). **No subscriptions or payments**—intended to stay free to run and use.

## Folder structure

```
/client          # Vite + React frontend
/server          # Express API (MVC: routes, controllers, models)
```

## Prerequisites

- **Node.js** 18+
- **MySQL** 8+ (or compatible)

## 1. Database setup

1. Start MySQL and create the schema:

   ```bash
   mysql -u root -p < server/schema.sql
   ```

2. Adjust database name, user, and password in `server/.env` (see below) if you did not use the defaults in `schema.sql`.

## 2. Backend (`/server`)

1. Copy environment file:

   ```bash
   cd server
   copy .env.example .env
   ```

   On macOS/Linux use `cp .env.example .env`.

2. Edit `server/.env`:

   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `JWT_SECRET` — long random string
   - `OPENAI_API_KEY` — optional; leave empty for **mock** AI responses
   - `CLIENT_ORIGIN` — e.g. `http://localhost:5173`
   - `PORT` — default `5000`

3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

   Health check: [http://localhost:5000/health](http://localhost:5000/health)

### API overview

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/auth/signup` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | Bearer JWT |
| POST | `/generate-resume` | Bearer JWT |
| POST | `/generate-cover-letter` | Bearer JWT |
| POST | `/api/generate-resume` | Same (alias) |
| POST | `/api/generate-cover-letter` | Same (alias) |

Request body for generate endpoints:

```json
{
  "name": "",
  "skills": "",
  "experience": "",
  "jobRole": "",
  "jobDescription": ""
}
```

## 3. Frontend (`/client`)

1. Install and start dev server:

   ```bash
   cd client
   npm install
   npm run dev
   ```

2. Open [http://localhost:5173](http://localhost:5173).

   Vite proxies `/api` and `/health` to `http://localhost:5000` (see `client/vite.config.js`).

## 4. Production build (client)

```bash
cd client
npm run build
npm run preview
```

Serve the `client/dist` static files from any host or put Nginx in front; point API requests to your Express server and set `CLIENT_ORIGIN` to your real frontend origin.

## Tech notes

- **Auth:** JWT in `Authorization: Bearer <token>`, stored in `localStorage` on the client.
- **PDF:** Client uses **html2canvas** + **jsPDF** (HTML → canvas → PDF) on the preview panel.
- **3D:** `@react-three/fiber`, `@react-three/drei` (OrbitControls, Float, Environment, Stars).
- **Motion:** Framer Motion on layout and micro-interactions.


## Preview 

![HireCraft](image.png)

## License

Use freely for learning and portfolios.
