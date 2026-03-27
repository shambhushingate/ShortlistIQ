from fastapi import APIRouter
from app.models.schemas import RoleSelectionRequest

router = APIRouter(prefix="/roles", tags=["roles"])


@router.post("/select")
def select_role(payload: RoleSelectionRequest) -> dict:
    return {"selected_role": payload.role, "workspace_url": f"/{payload.role}/dashboard"}
