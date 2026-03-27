from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_matching import compute_match_score

router = APIRouter(prefix="/matching", tags=["matching"])


class MatchRequest(BaseModel):
    job_description: str
    resume_text: str


@router.post("/score")
def score_candidate(payload: MatchRequest) -> dict:
    return compute_match_score(payload.job_description, payload.resume_text)
