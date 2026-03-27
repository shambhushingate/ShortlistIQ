from fastapi import APIRouter

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("")
def get_analytics() -> dict:
    return {
        "hiring_success_rate": 0.68,
        "time_to_hire_days": 17,
        "pipeline_stats": {
            "applied": 240,
            "screened": 160,
            "interviewed": 72,
            "hired": 21,
        },
    }
