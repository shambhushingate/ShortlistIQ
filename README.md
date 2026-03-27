# ShortlistIQ - Intelligent Recruitment Ecosystem

ShortlistIQ is a full-stack AI SaaS starter project with dual-role workspaces (Candidate + Recruiter) and admin controls. It includes:

- React + Vite + Tailwind frontend with landing/auth/role-selection + enterprise dashboards
- FastAPI backend with modular routes and AI-ready services
- Dummy data and mock AI functions for quick demos
- Production-minded structure that can scale into a startup platform

## Project Structure

```text
frontend/
  src/
    components/
    hooks/
    layouts/
    pages/
    services/
backend/
  app/
    routes/
    services/
    models/
    utils/
```

## Insforge Backend (Recommended)

ShortlistIQ is now wired to Insforge from the frontend service layer.

1. Create `frontend/.env` from `.env.example`
2. Set:
   - `VITE_INSFORGE_BASE_URL`
   - `VITE_INSFORGE_ANON_KEY`
3. Run schema setup in your Insforge SQL console using `insforge-schema.sql`

If Insforge is unavailable, the app gracefully falls back to mock/local API data for demo continuity.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend docs: `http://localhost:8000/docs`

## Core Frontend Routes

- `/` Landing page
- `/auth/login` and `/auth/register`
- `/role-selection`
- `/candidate/*` Candidate workspace
- `/recruiter/*` Recruiter workspace
- `/admin` Admin panel

## Core Backend APIs

- `/auth/*`, `/roles/select`
- `/jobs`, `/candidates`, `/applications`
- `/resume/upload`, `/matching/score`
- `/interview/*`, `/outreach/send`
- `/analytics`, `/settings`, `/admin/overview`

## Notes

- Local FastAPI backend is still present for fallback and extension.
- Primary data integration path is Insforge SDK via `frontend/src/services/insforge.ts`.

