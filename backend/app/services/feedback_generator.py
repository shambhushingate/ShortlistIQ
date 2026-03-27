def generate_feedback(candidate_name: str, evaluation: dict) -> dict:
    recommendation = "Shortlist" if evaluation["overall_score"] >= 75 else "Further Review"
    return {
        "summary": f"{candidate_name} demonstrated strong potential during AI interview.",
        "strengths": ["Structured thinking", "Clear communication", "Relevant role context"],
        "weaknesses": ["Could provide deeper technical specifics"],
        "final_recommendation": recommendation,
    }
