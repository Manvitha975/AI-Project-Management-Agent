from fastapi import APIRouter

router = APIRouter(
    prefix="/meeting",
    tags=["Meeting Intelligence"]
)

@router.post("/summarize")
def summarize_meeting(payload: dict):
    notes = payload.get("notes", "")

    return {
        "summary": "Meeting processed successfully.",
        "meeting_notes": notes
    }