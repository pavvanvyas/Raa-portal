# Raa Portal

A hub-and-spoke web portal scaffold for modular enterprise apps.

## Structure

- `client/` — React + Vite frontend portal
- `server/` — Express API backend

## Run locally

1. Install dependencies
   ```bash
   npm install
   npm --workspace client install
   npm --workspace server install
   ```

2. Start development servers
   ```bash
   npm run dev
   ```

3. Open the portal
   - Frontend: `http://localhost:4173`
   - Backend API: `http://localhost:5000`

## Architecture

- Hub: centralized portal experience
- Spokes: modules and apps within each functional area
- API gateway pattern ready for future microservices
