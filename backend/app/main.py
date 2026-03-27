from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import admin, analytics, applications, auth, candidates, interview, jobs, matching, outreach, resume, roles, settings

app = FastAPI(
    title="ShortlistIQ API",
    description="Autonomous Hiring Assistant backend",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(roles.router)
app.include_router(jobs.router)
app.include_router(candidates.router)
app.include_router(applications.router)
app.include_router(resume.router)
app.include_router(matching.router)
app.include_router(interview.router)
app.include_router(outreach.router)
app.include_router(analytics.router)
app.include_router(settings.router)
app.include_router(admin.router)


@app.get("/")
def root() -> dict:
    return {
        "name": "ShortlistIQ API",
        "status": "ok",
        "docs": "/docs",
    }
