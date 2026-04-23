# Deployment

## Frontend: Vercel

- Project root: `fe`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL=<your Railway API URL>/api`

## Backend: Railway

- Project root: `be`
- Build command: `npm run build`
- Start command: `npm start`
- Required environment variables:
  - `DATABASE_URL`
  - `DIRECT_URL`
  - `PORT`
  - `FRONTEND_ORIGINS` (comma-separated Vercel URL(s), e.g. `https://your-app.vercel.app`)

## Notes

- The backend accepts multiple frontend origins through `FRONTEND_ORIGINS`.
- Prisma client generation runs automatically during install on Railway via `postinstall`.