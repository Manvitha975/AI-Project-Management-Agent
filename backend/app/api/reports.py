from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.auth.dependencies import get_current_user
from app.models.project import Project

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)

@router.get("/weekly")
def weekly_report(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    projects = db.query(Project).all()

    planning = len([p for p in projects if p.status == "Planning"])
    progress = len([p for p in projects if p.status == "In Progress"])
    completed = len([p for p in projects if p.status == "Completed"])
    high_priority = len([p for p in projects if p.priority == "High"])

    health = "Excellent"

    if high_priority > 2:
        health = "Critical"

    elif high_priority > 0:
        health = "Needs Attention"

    return {

        "executive_summary":
        "Project execution is progressing as planned.",

        "completed": completed,

        "planning": planning,

        "progress": progress,

        "high_priority": high_priority,

        "health": health,

        "recommendations":[

            "Prioritize high priority projects.",

            "Complete pending backend APIs.",

            "Review RAID items before client meeting.",

            "Prepare sprint planning."

        ]

    }