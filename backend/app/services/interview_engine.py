def generate_next_question(role: str, previous_answer: str | None = None) -> str:
    if not previous_answer:
        return f"For the {role} role, describe a high-impact project you owned end-to-end."
    if "team" in previous_answer.lower():
        return "How did you handle conflict and alignment across cross-functional teams?"
    return "What metrics did you track, and what measurable outcomes improved?"


def evaluate_answer(answer: str) -> dict:
    length_score = min(40, len(answer) // 4)
    technical = min(100, 60 + length_score)
    communication = min(100, 65 + length_score // 2)
    overall = int((technical * 0.6) + (communication * 0.4))
    return {
        "technical_score": technical,
        "communication_score": communication,
        "overall_score": overall,
    }
