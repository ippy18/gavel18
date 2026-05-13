# GAVEL website-ready package

I verified the project builds successfully.

## What this contains
- `client/` = React + Vite frontend
- `server/` = Express API backend for the AI tools
- `client/dist/` = built static website output

## Local run
```bash
npm install --workspaces
npm run dev:server
npm run dev:client
```

## Deploy frontend on Vercel
Use these settings:
- Framework: Vite
- Root directory: leave as project root
- Install command: `npm install --workspaces`
- Build command: `npm run build --workspace client`
- Output directory: `client/dist`

Add this environment variable in Vercel once your backend is live:
- `VITE_API_BASE=https://YOUR-BACKEND-URL`

## Deploy backend
You need a backend host such as Render/Railway/Fly.io.
Set environment variables:
- `OPENAI_API_KEY=...`
- `AI_PROVIDER=openai`
- `CORS_ORIGIN=https://YOUR-VERCEL-SITE.vercel.app`

Without the backend/API key, the site will load but the AI tool buttons cannot return real results.
