from datetime import datetime


def send_outreach_email(candidate_email: str, candidate_name: str, template_type: str) -> dict:
    subject = (
        "You have been shortlisted at ShortlistIQ partner company"
        if template_type == "shortlist"
        else "Interview invitation from ShortlistIQ partner company"
    )
    return {
        "to": candidate_email,
        "subject": subject,
        "message": f"Hello {candidate_name}, this is an automated {template_type} email.",
        "sent_at": datetime.utcnow().isoformat() + "Z",
        "status": "queued",
    }
