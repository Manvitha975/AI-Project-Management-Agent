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

    planning = len(
        [p for p in projects if p.status == "Planning"]
    )

    progress = len(
        [p for p in projects if p.status == "In Progress"]
    )

    completed = len(
        [p for p in projects if p.status == "Completed"]
    )

    return {

        "total_projects":len(projects),

        "planning":planning,

        "progress":progress,

        "completed":completed

    }