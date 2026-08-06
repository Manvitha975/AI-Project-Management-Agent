from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.auth.dependencies import get_current_user
from app.models.project import Project

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    projects = db.query(Project).all()

    planning = len([p for p in projects if p.status == "Planning"])
    progress = len([p for p in projects if p.status == "In Progress"])
    completed = len([p for p in projects if p.status == "Completed"])
    high_priority = len([p for p in projects if p.priority == "High"])

    # AI Health

    if high_priority >= 3:
        health = "Critical"

    elif high_priority > 0:
        health = "Needs Attention"

    elif completed >= progress:
        health = "Excellent"

    else:
        health = "On Track"

    recommendation = "Project delivery is on track."

    if health == "Critical":
        recommendation = (
            "Several high priority projects need immediate attention."
        )

    elif health == "Needs Attention":
        recommendation = (
            "Focus on high priority projects and close pending tasks."
        )

    return {

        "projects": [

            {
                "id": p.id,
                "name": p.name,
                "status": p.status,
                "priority": p.priority,
                "description": p.description,
            }

            for p in projects

        ],

        "total_projects": len(projects),

        "planning": planning,

        "progress": progress,

        "completed": completed,

        "high_priority": high_priority,

        "health": health,

        "recommendation": recommendation,

        "today_sprint": [

            "Complete pending backend APIs",

            "Resolve high priority issues",

            "Review project progress",

            "Prepare weekly report"

        ],

        "meetings": [

            {
                "time": "09:30 AM",
                "title": "Sprint Planning"
            },

            {
                "time": "02:00 PM",
                "title": "Client Review"
            },

            {
                "time": "04:30 PM",
                "title": "Architecture Discussion"
            }

        ],

        "end_of_day": {

            "completed_tasks": completed,

            "pending_tasks": planning + progress,

            "high_risks": high_priority

        },
        "executive_summary": (
            f"Overall project health is {health}. "
            f"There are {high_priority} high priority project(s), "
            f"{planning} project(s) in planning, "
            f"{progress} project(s) in progress and "
            f"{completed} completed project(s). "
            f"Today's focus should be completing high priority work before client meetings."
        ),

    }