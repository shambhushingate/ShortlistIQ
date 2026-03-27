from collections import Counter


def _tokenize(text: str) -> list[str]:
    return [token.strip(".,()").lower() for token in text.split() if token.strip()]


def compute_match_score(job_description: str, resume_text: str) -> dict:
    job_tokens = Counter(_tokenize(job_description))
    resume_tokens = Counter(_tokenize(resume_text))
    overlap = sum((job_tokens & resume_tokens).values())
    baseline = max(1, len(job_tokens))
    score = min(100, int((overlap / baseline) * 100))

    missing = [token for token in job_tokens if token not in resume_tokens][:6]
    return {
        "match_percent": score,
        "skill_gap_analysis": missing,
    }
