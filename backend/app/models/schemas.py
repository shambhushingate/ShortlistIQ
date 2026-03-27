from pydantic import BaseModel, EmailStr, Field
from typing import List, Literal


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class JobCreate(BaseModel):
    title: str
    description: str
    skills_required: List[str]
    experience_level: str


class JobOut(JobCreate):
    id: str
    applicants_count: int
    status: Literal["Open", "Closed"] = "Open"


class CandidateOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str
    skills: List[str]
    experience_years: int
    match_score: int
    status: Literal["Applied", "Interview", "Shortlisted", "Rejected"]
    strengths: List[str]
    weaknesses: List[str]


class InterviewRequest(BaseModel):
    job_id: str
    candidate_id: str
    answer: str | None = None


class InterviewEvaluation(BaseModel):
    technical_score: int
    communication_score: int
    overall_score: int
    next_question: str


class OutreachRequest(BaseModel):
    candidate_email: EmailStr
    candidate_name: str
    template_type: Literal["shortlist", "invite"]


class RoleSelectionRequest(BaseModel):
    role: Literal["candidate", "recruiter", "admin"]


class ApplicationOut(BaseModel):
    id: str
    candidate_id: str
    job_id: str
    stage: Literal["Applied", "Screening", "Interview", "Selected", "Rejected"]
    updated_at: str
