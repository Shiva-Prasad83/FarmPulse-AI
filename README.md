# 🌾 FarmPulse AI

> AI-powered crop selling decision assistant for farmers.

---

## Problem

Farmers receive fragmented information about crop prices, demand, transportation, weather, and market conditions. Converting that fragmentation into a timely selling decision is hard — and delays cost money.

## Solution

FarmPulse AI combines these signals into one explainable recommendation:

```
SELL NOW  |  WAIT  |  STORE  |  FIND BETTER BUYER
```

Every recommendation explains **what to do**, **why**, **how much to expect**, and **where to sell**.

---

## Key Features

| Feature | Description |
|---|---|
| AI Crop Recommendation | Deterministic engine + LLM explanation |
| Market Comparison | Up to 5 markets, ranked by net realization |
| Price Trend Chart | 14-day history + 7-day AI forecast |
| Buyer Matching | Ranked verified buyers by price, distance, rating |
| Logistics Estimate | Route, distance, transport cost, travel time |
| AI Assistant | Chat with context-aware LLM about your recommendation |
| Demo Mode | One-click load of Tomato/Hyderabad demo scenario |
| Auth | JWT register/login/logout (optional — guest mode works) |

---

## Technology Stack

- **Frontend** — React 18, Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide
- **Backend** — Node.js, Express.js, MongoDB, Mongoose
- **AI** — Groq (Llama 3) or OpenAI — configurable via `.env`

---

## Architecture

```
Browser (React + Vite)
    │  Axios → /api/*
    ▼
Express Server (Node.js)
    ├── /api/recommendations/analyze  → Recommendation Engine (deterministic)
    │                                 → AI Service (LLM explanation)
    ├── /api/ai/chat                  → AI Service (chat)
    ├── /api/markets                  → Mock market data
    ├── /api/crops                    → Crop config + buyer matching
    └── MongoDB                       → Persists analyses & recommendations
```

---

## Deploying to Vercel

Both the frontend and backend are deployed as **separate Vercel projects**.

### Prerequisites
- [Vercel account](https://vercel.com) (free tier works)
- [Vercel CLI](https://vercel.com/docs/cli): `npm i -g vercel`
- MongoDB Atlas cluster (free tier at [mongodb.com/atlas](https://mongodb.com/atlas))

---

### Step 1 — Deploy the Backend

```bash
cd server
vercel
```

Vercel will detect `vercel.json` and deploy the Express app as a serverless function.

In **Vercel → Project → Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/farmpulse` |
| `JWT_SECRET` | any long random string |
| `AI_API_KEY` | your Groq or OpenAI key |
| `AI_PROVIDER` | `groq` or `openai` |
| `AI_MODEL` | `llama3-8b-8192` or `gpt-3.5-turbo` |
| `CLIENT_URL` | your frontend Vercel URL (add after Step 2) |
| `NODE_ENV` | `production` |

Note your backend URL — it will look like `https://farmpulse-api.vercel.app`.

---

### Step 2 — Deploy the Frontend

```bash
cd client
vercel
```

In **Vercel → Project → Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `VITE_API_URL` | your backend URL from Step 1, e.g. `https://farmpulse-api.vercel.app` |

Then **redeploy** the frontend so the env var is picked up:

```bash
vercel --prod
```

---

### Step 3 — Update CORS on the backend

Go back to the backend Vercel project → Environment Variables, update:

```
CLIENT_URL = https://your-farmpulse-client.vercel.app
```

Redeploy the backend:

```bash
cd server && vercel --prod
```

---

### Quick Deploy (no CLI)

1. Push the repo to GitHub
2. Import `server/` as a new Vercel project → add env vars → deploy
3. Import `client/` as a new Vercel project → add `VITE_API_URL` → deploy

---

## Quick Start (Local)

### 1. Clone & Install

```bash
git clone <repo>
cd farm-pulse-ai
npm run install:all
```

### 2. Configure environment

Copy `server/.env` and fill in your values:

```bash
cp server/.env server/.env.local
```

Key variables:

```
MONGODB_URI=mongodb://localhost:27017/farmpulse
AI_API_KEY=your_groq_or_openai_key
AI_PROVIDER=groq          # or: openai
AI_MODEL=llama3-8b-8192   # or: gpt-3.5-turbo
JWT_SECRET=change_me
```

> **AI key is optional.** Without it the app uses deterministic fallback responses.

### 3. Seed demo data (optional)

```bash
npm run seed
# Demo login: ravi@farmpulse.demo / demo1234
```

### 4. Run

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- Backend API: http://localhost:5000/api/health

---

## Demo Scenario

Click **Load Demo** on the dashboard or run the demo scenario:

| Field | Value |
|---|---|
| Crop | Tomato |
| Quantity | 4200 kg |
| Location | Hyderabad |
| Quality | Grade A |
| Harvest | Tomorrow |
| Storage | 1–3 days |

Expected output:
```
WAIT 3 DAYS  —  84% confidence
Current Price:   ₹27/kg
Expected Price:  ₹28–31/kg
Best Market:     Hyderabad
Realization:     ₹27.8/kg
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start both frontend and backend |
| `npm run server` | Backend only |
| `npm run client` | Frontend only |
| `npm run seed` | Seed MongoDB with demo data |
| `npm run build` | Production build of frontend |

---

## Disclaimer

> This prototype uses **simulated/demo agricultural market data** and AI-generated estimates for demonstration purposes. It is **not intended** to provide guaranteed financial, agricultural, or market advice. All prices, buyer contacts, and market data shown are fictional and for demo use only.

---

## License

MIT — Hackathon prototype.
