from fastapi import APIRouter
from app.models.schemas import OutreachRequest
from app.services.outreach_service import send_outreach_email

router = APIRouter(prefix="/outreach", tags=["outreach"])


@router.post("/send")
def send(payload: OutreachRequest) -> dict:
    return send_outreach_email(
        candidate_email=payload.candidate_email,
        candidate_name=payload.candidate_name,
        template_type=payload.template_type,
    )
