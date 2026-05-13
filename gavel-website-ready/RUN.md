# GAVEL — Run It Locally

## 1. Server (port 8787)

```bash
cd gavel/server
npm install
cp .env.example .env
# Open .env and add your OPENAI_API_KEY (or set AI_PROVIDER=anthropic and add ANTHROPIC_API_KEY)
npm run dev
```

Health check: open `http://localhost:8787/api/health` — you should see `{ ok: true }`.

## 2. Client (port 5173)

```bash
cd gavel/client
npm install
cp .env.example .env
# Default VITE_API_BASE=http://localhost:8787 already points at the server
npm run dev
```

Open `http://localhost:5173`.

## 3. Logging in (MVP)

Auth is mocked via `localStorage`. Click **Sign in** on the landing page → enter any email → you land in the dashboard. To wire Supabase, see `README.md` §5.

## 4. What ships in this MVP

**Public:** Landing · About · Features · Ethics · Login
**Dashboard:** Quick-launch grid · recent analyses · award trajectory · conference mode preview
**8 live tools:**
1. Speech Analyzer
2. Country / Role Intelligence Brief
3. Bloc Strategy Builder
4. Chair Vision Simulator
5. Resolution Coach
6. Crisis Directive Coach
7. Research Organizer
8. Conference Debrief

**6 stubbed routes** (Global Politics Context Engine · Motion & Procedure Advisor · POI Trainer · Award Pathway Tracker · Delegation Mode · Active Conference Mode) render a roadmap page and will plug into the existing dispatcher pattern.

## 5. Architecture, in one paragraph

The server registers every tool in `server/src/routes/tools.js` as one object. Adding a new tool = writing `server/src/prompts/<name>.js` with `{name, system, buildUser, validate, fallback}`, registering it in the dispatcher, and creating a matching `client/src/tools/<Name>.tsx`. The Zod schema validates the LLM's JSON; one repair retry; then graceful fallback with a `degraded: true` flag the UI honors. Every system prompt is wrapped in `SHARED_GUARDRAILS` to enforce *mentor, not ghostwriter* at the model level — not just the UI.

## 6. Expanding to the remaining tools

See `README.md` §10. The TL;DR: each remaining tool's schema and prompt are described in the README; adding one is roughly 80 lines of server code + 200 lines of client UI following the pattern in `client/src/tools/SpeechAnalyzer.tsx`.
