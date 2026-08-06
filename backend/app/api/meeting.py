from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/meeting",
    tags=["Meeting Intelligence"]
)

class MeetingRequest(BaseModel):
    notes: str

@router.post("/summarize")
def summarize_meeting(request: MeetingRequest):

    return {
        "summary": f"""
Meeting Summary

The meeting has been analyzed successfully.

Key Discussion:
{request.notes[:200]}

Action Items:
• Complete pending backend integration
• Finish testing
• Prepare client demo
""",
        "meeting_notes": request.notes
    }