from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.auth.dependencies import get_current_user

from app.models.project import Project

router = APIRouter(
    prefix="/search",
    tags=["Global Search"]
)

@router.get("/")
def global_search(
    q: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    projects = db.query(Project).all()

    results = []

    for project in projects:

        if q.lower() in project.name.lower():

            results.append({

                "type": "Project",

                "title": project.name,

                "description": project.description,

                "status": project.status

            })

    return results