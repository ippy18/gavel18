# GAVEL deployment notes

## Local run
1. `cd server && cp .env.example .env`
2. Put your OpenAI or Anthropic key in `server/.env`.
3. In Terminal 1: `cd server && npm install && npm run dev`
4. In Terminal 2: `cd client && npm install && npm run dev`
5. Open the Vite URL, usually `http://localhost:5173`.

## Frontend deploy
- Vercel or Netlify can deploy the `client` folder.
- Build command: `npm run build`
- Output folder: `dist`
- Environment variable: `VITE_API_BASE=https://your-server-url`

## Backend deploy
- Render, Railway, Fly.io, or Heroku-style services can deploy the `server` folder.
- Start command: `npm start`
- Required env vars: `AI_PROVIDER`, the matching API key, `CORS_ORIGIN` set to your frontend URL.

## Important production upgrades
- Move browser local history to Supabase using `docs/SUPABASE_SCHEMA.sql`.
- Add real auth before storing user work in the cloud.
- Add stronger abuse protection and stricter rate limits.
- Add payment/billing only after the free beta produces real user feedback.
