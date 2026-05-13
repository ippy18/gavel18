# Vercel-ready check

This package was checked locally for a Vercel-style deployment.

Passed checks:
- `npm install --workspaces`
- `npm run build`
- TypeScript build through `tsc -b`
- Vite production build
- Express API health endpoint locally: `/api/health`
- Express tools endpoint locally: `/api/tools`
- Production dependency audit: `npm audit --omit=dev` returned 0 vulnerabilities

Important deployment variables:
- Add `OPENAI_API_KEY` in Vercel Project Settings > Environment Variables.
- Optional: `AI_PROVIDER=openai`, `OPENAI_MODEL=gpt-4o-mini`.

What was fixed:
- Frontend API calls now default to same-origin `/api/...` instead of `localhost:8787`.
- Added a Vercel serverless API entry at `api/index.js`.
- Updated `vercel.json` so `/api/*` goes to the serverless backend and all other routes go to the React app.
