from fastapi import APIRouter, HTTPException
from app.models.schemas import CandidateOut
from app.services.dummy_store import candidates_store

router = APIRouter(prefix="/candidates", tags=["candidates"])


@router.get("", response_model=list[CandidateOut])
def get_candidates() -> list[CandidateOut]:
    return candidates_store


@router.get("/{candidate_id}", response_model=CandidateOut)
def get_candidate(candidate_id: str) -> CandidateOut:
    candidate = next((c for c in candidates_store if c.id == candidate_id), None)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate
