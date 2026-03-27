from fastapi import APIRouter
from app.models.schemas import ApplicationOut
from app.services.dummy_store import applications_store

router = APIRouter(prefix="/applications", tags=["applications"])


@router.get("", response_model=list[ApplicationOut])
def get_applications() -> list[ApplicationOut]:
    return applications_store
