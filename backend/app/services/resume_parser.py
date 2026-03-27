from io import BytesIO
import fitz


def extract_pdf_text(content: bytes) -> str:
    doc = fitz.open(stream=BytesIO(content), filetype="pdf")
    parts: list[str] = []
    for page in doc:
        parts.append(page.get_text())
    return "\n".join(parts).strip()


def parse_resume_with_llm_stub(text: str) -> dict:
    lowered = text.lower()
    skills = []
    for skill in ["python", "react", "typescript", "fastapi", "sql", "aws", "docker"]:
        if skill in lowered:
            skills.append(skill.title())

    return {
        "skills": skills or ["Communication", "Problem Solving"],
        "experience": "3-7 years (estimated)",
        "education": "Bachelor's degree or equivalent (estimated)",
    }
