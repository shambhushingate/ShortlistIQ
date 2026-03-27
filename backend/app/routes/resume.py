from fastapi import APIRouter, File, HTTPException, UploadFile
from app.services.resume_parser import extract_pdf_text, parse_resume_with_llm_stub

router = APIRouter(prefix="/resume", tags=["resume"])


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)) -> dict:
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    content = await file.read()
    text = extract_pdf_text(content)
    parsed = parse_resume_with_llm_stub(text)
    return {
        "filename": file.filename,
        "text_preview": text[:500],
        **parsed,
    }
