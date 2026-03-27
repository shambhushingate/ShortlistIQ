from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/settings", tags=["settings"])


class SettingsPayload(BaseModel):
    company_name: str
    email_provider: str
    openai_api_key: str


@router.get("")
def get_settings() -> dict:
    return {
        "company_name": "ShortlistIQ Inc.",
        "email_provider": "smtp",
        "openai_api_key": "sk-demo-hidden",
    }


@router.post("")
def save_settings(payload: SettingsPayload) -> dict:
    return {"saved": True, "settings": payload.model_dump()}
