# Steve AI Backend (MVP)

Simple TypeScript + Express backend scaffold for Barracuda Piscine Spas Béton.

## Phase 1 scope

- Health route
- SMS webhook route
- Agent test route
- Clean project structure (`routes`, `controllers`, `services`)
- Environment variables setup

## Project structure

```txt
src/
  app.ts
  index.ts
  config/
    env.ts
  routes/
    health.routes.ts
    sms.routes.ts
    agent.routes.ts
  controllers/
    health.controller.ts
    sms.controller.ts
    agent.controller.ts
  services/
    agent.service.ts
```

## Setup

```bash
npm install
cp .env.example .env
```

## Run (development)

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Routes

- `GET /health`
- `POST /webhooks/sms`
- `POST /agent/test`

## Notes

- SMS route currently acknowledges payload only.
- Agent route is a test stub for future orchestration.
- Shopify / Google Sheets integrations are intentionally deferred for the MVP foundation.
