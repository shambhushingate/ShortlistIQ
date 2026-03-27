from fastapi import APIRouter, HTTPException
from app.models.schemas import JobCreate, JobOut
from app.services.dummy_store import jobs_store

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.post("", response_model=JobOut)
def create_job(payload: JobCreate) -> JobOut:
    new_job = JobOut(
        id=f"j{len(jobs_store) + 1}",
        applicants_count=0,
        status="Open",
        **payload.model_dump(),
    )
    jobs_store.append(new_job)
    return new_job


@router.get("", response_model=list[JobOut])
def get_jobs() -> list[JobOut]:
    return jobs_store


@router.get("/{job_id}", response_model=JobOut)
def get_job(job_id: str) -> JobOut:
    job = next((j for j in jobs_store if j.id == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job
