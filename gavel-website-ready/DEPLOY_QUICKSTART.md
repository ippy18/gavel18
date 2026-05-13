# GAVEL: quick publish checklist

This repo is ready to upload to GitHub.

## 1) Upload to GitHub
Create a new GitHub repository called `gavel`, then upload everything inside this folder.

## 2) Publish the frontend on Vercel
1. Go to Vercel and import the GitHub repo.
2. Vercel should use the included `vercel.json`.
3. Add this environment variable after your backend is deployed:
   - `VITE_API_BASE=https://YOUR-RENDER-BACKEND-URL`
4. Deploy.

## 3) Publish the backend on Render
1. Go to Render and create a new Web Service from the same GitHub repo.
2. Use these settings if Render does not auto-read `render.yaml`:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Add environment variables:
   - `NODE_ENV=production`
   - `AI_PROVIDER=openai` or `anthropic`
   - `OPENAI_API_KEY=your_key_here` if using OpenAI
   - `ANTHROPIC_API_KEY=your_key_here` if using Anthropic
   - `CORS_ORIGIN=https://YOUR-VERCEL-FRONTEND-URL`

## 4) Connect frontend to backend
Once Render gives you a backend URL, add it in Vercel:

```env
VITE_API_BASE=https://YOUR-RENDER-BACKEND-URL
```

Redeploy the frontend.

## 5) Test
Open your Vercel URL and try the Speech Analyzer. If it fails, check:
- the backend URL in `VITE_API_BASE`
- API key exists on Render
- `CORS_ORIGIN` exactly matches the Vercel URL
- backend health route: `https://YOUR-RENDER-BACKEND-URL/api/health`

## Notes
The app runs without cloud auth/database by using local browser history. Supabase schema notes are in `docs/SUPABASE_SCHEMA.sql` for later.
