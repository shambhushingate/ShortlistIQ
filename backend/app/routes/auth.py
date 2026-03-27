from fastapi import APIRouter
from app.models.schemas import LoginRequest, TokenResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest) -> TokenResponse:
    token = f"demo-token-for-{payload.email}"
    return TokenResponse(access_token=token)


@router.post("/signup", response_model=TokenResponse)
def signup(payload: LoginRequest) -> TokenResponse:
    token = f"demo-token-for-{payload.email}"
    return TokenResponse(access_token=token)
