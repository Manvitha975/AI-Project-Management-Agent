from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.auth.dependencies import get_current_user

from app.models.project import Project

from pydantic import BaseModel

router = APIRouter(
    prefix="/copilot",
    tags=["AI Copilot"]
)

class CopilotRequest(BaseModel):
    question: str


@router.post("/ask")
def ask_ai(
    request: CopilotRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    question = request.question.lower()

    projects = db.query(Project).all()

    planning = len([p for p in projects if p.status == "Planning"])

    progress = len([p for p in projects if p.status == "In Progress"])

    completed = len([p for p in projects if p.status == "Completed"])

    high_priority = len([p for p in projects if p.priority == "High"])


    if "health" in question:

        return {

            "answer":
            f"""
Overall Project Health

Completed Projects : {completed}

Projects In Progress : {progress}

Planning Projects : {planning}

High Priority Projects : {high_priority}
"""

        }


    if "project" in question:

        names = "\n".join(
            [f"- {p.name}" for p in projects]
        )

        return {

            "answer":
            f"""
Current Projects

{names}
"""

        }


    if "priority" in question:

        return {

            "answer":
            f"""
There are {high_priority} high priority project(s).
"""

        }


    if "sprint" in question:

        return {

            "answer":
            """
Today's Sprint

• Complete backend APIs

• Review project health

• Resolve high priority issues

• Prepare weekly report
"""

        }


    return {

        "answer":
        """
I can help with:

• Project Health

• Sprint Planning

• Projects

• Weekly Reports

• RAID

Try asking:

"What is the project health?"

"Show all projects"

"Today's sprint"

"High priority projects"
"""

    }