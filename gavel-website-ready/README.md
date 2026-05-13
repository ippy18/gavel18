# GAVEL Launch Build

GAVEL is an AI-powered Model UN command center: a mentor, not a ghostwriter. This merged build combines the full-stack app structure from `gavel.tar` with the sharper luxury/product positioning from `gavel-web.tar`, then adds the missing launch scaffolding and extra live modules.

## What is included

### Frontend
- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion
- Polished luxury/diplomacy UI
- Public pages: landing, about, features, ethics, login placeholder
- Dashboard shell
- Local saved history
- Conference Mode local note tracker

### Backend
- Node + Express API
- OpenAI or Anthropic provider switch
- Rate limiting, Helmet, CORS, JSON validation
- Tool-specific prompt architecture
- Guardrails: mentor not ghostwriter, verify current facts, avoid fake sources

### Live tools
- Speech Analyzer
- Country / Role Intelligence Brief
- Global Politics Context Engine
- Bloc Strategy Builder
- Chair Vision Simulator
- Resolution / Working Paper Coach
- Crisis Directive Coach
- Motion & Procedure Advisor
- POI / Crossfire Trainer
- Award Pathway Tracker
- Research Organizer
- Conference Debrief
- Conference Mode note tracker


## Easiest publishing path

Upload this entire folder to GitHub. Then deploy:

- Frontend: Vercel, using the included `vercel.json`
- Backend: Render, using the included `render.yaml`

For the exact click-by-click checklist, see `DEPLOY_QUICKSTART.md`.

## Local setup

### 1. Server
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Edit `server/.env` with either an OpenAI or Anthropic key.

### 2. Client
Open a second terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Then open the Vite URL, usually:
```text
http://localhost:5173
```

## Environment variables

Server:
```env
PORT=8787
CORS_ORIGIN=http://localhost:5173
AI_PROVIDER=openai
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

Client:
```env
VITE_API_BASE=http://localhost:8787
```

## Deployment

See `docs/DEPLOYMENT.md`.

## Database

The current MVP stores user history locally in the browser so it can run immediately. When ready, use `docs/SUPABASE_SCHEMA.sql` to add cloud accounts, saved analyses, and conference sessions.

## Notes

This is not official UN advice, legal advice, or a replacement for independent research. Current geopolitical facts should always be verified with reliable sources and the conference background guide.
