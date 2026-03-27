from fastapi import APIRouter, HTTPException
from app.models.schemas import InterviewEvaluation, InterviewRequest
from app.services.dummy_store import candidates_store
from app.services.interview_engine import evaluate_answer, generate_next_question
from app.services.feedback_generator import generate_feedback

router = APIRouter(prefix="/interview", tags=["interview"])


@router.post("/ask")
def ask_question(payload: InterviewRequest) -> dict:
    candidate = next((c for c in candidates_store if c.id == payload.candidate_id), None)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return {"question": generate_next_question(candidate.role, payload.answer)}


@router.post("/evaluate", response_model=InterviewEvaluation)
def evaluate(payload: InterviewRequest) -> InterviewEvaluation:
    answer = payload.answer or ""
    scores = evaluate_answer(answer)
    question = generate_next_question("role", answer)
    return InterviewEvaluation(next_question=question, **scores)


@router.post("/feedback")
def feedback(payload: InterviewRequest) -> dict:
    candidate = next((c for c in candidates_store if c.id == payload.candidate_id), None)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    scores = evaluate_answer(payload.answer or "")
    return generate_feedback(candidate.name, scores)
