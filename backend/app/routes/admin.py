from fastapi import APIRouter

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/overview")
def overview() -> dict:
    return {
        "users": {"candidates": 1280, "recruiters": 95, "admins": 6},
        "jobs": {"active": 212, "closed": 689},
        "interview_logs_last_24h": 304,
        "ai_monitoring_status": "healthy",
    }
