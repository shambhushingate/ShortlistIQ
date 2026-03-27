from app.models.schemas import CandidateOut, JobOut


jobs_store: list[JobOut] = [
    JobOut(
        id="j1",
        title="Senior Frontend Engineer",
        description="Build performant React dashboards and design systems.",
        skills_required=["React", "TypeScript", "Tailwind", "Testing"],
        experience_level="Senior",
        applicants_count=42,
        status="Open",
    ),
    JobOut(
        id="j2",
        title="AI Product Manager",
        description="Lead AI-assisted hiring workflows and experimentation.",
        skills_required=["Product", "LLMs", "Analytics"],
        experience_level="Mid-Senior",
        applicants_count=25,
        status="Open",
    ),
]

candidates_store: list[CandidateOut] = [
    CandidateOut(
        id="c1",
        name="Aisha Khan",
        email="aisha@example.com",
        role="Senior Frontend Engineer",
        skills=["React", "TypeScript", "Tailwind", "Jest"],
        experience_years=6,
        match_score=91,
        status="Shortlisted",
        strengths=["Strong UI architecture", "Performance optimization"],
        weaknesses=["Limited backend depth"],
    ),
    CandidateOut(
        id="c2",
        name="Rahul Verma",
        email="rahul@example.com",
        role="AI Product Manager",
        skills=["Roadmapping", "Prompting", "SQL", "Experimentation"],
        experience_years=5,
        match_score=84,
        status="Interview",
        strengths=["Data-driven PM", "Cross-functional communication"],
        weaknesses=["Hands-on coding limited"],
    ),
]

applications_store = [
    {"id": "a1", "candidate_id": "c1", "job_id": "j1", "stage": "Interview", "updated_at": "2026-03-25"},
    {"id": "a2", "candidate_id": "c2", "job_id": "j2", "stage": "Screening", "updated_at": "2026-03-24"},
]
