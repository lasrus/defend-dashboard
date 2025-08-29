# DefendSphere Dashboard (React + Vite + Tailwind + Recharts + Express)

## Prerequisites
- Node.js v20+ and npm

## Run locally
### 1) Backend
```
cd backend
npm install
npm run dev
# API on http://localhost:4000
```

### 2) Frontend
```
cd frontend
npm install
npm run dev
# App on http://localhost:5173 (proxy /api -> 4000)
```

## Build
```
cd frontend && npm run build
# dist/ can be served with nginx
```

## Notes
- Tailwind theme colors and layout styled to resemble your PDF (dark slate, indigo accents).
- Pages fetch from `/api/...`; swap mock data in `backend/server.js` with DB queries later.
