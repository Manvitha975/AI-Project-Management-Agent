from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.auth.dependencies import get_current_user

from app.models.project import Project
from app.repositories.project_repository import ProjectRepository
from app.schemas.project import (
    ProjectCreate,
    ProjectUpdate,
    ProjectResponse,
)

router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)


@router.post("/", response_model=ProjectResponse)
def create_project(
    project: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    new_project = Project(
    name=project.name,
    description=project.description,
    status=project.status,
    priority=project.priority,
    owner_id=current_user["user_id"],
)

    return ProjectRepository.create(db, new_project)


from typing import Optional
from fastapi import Query

@router.get("/", response_model=list[ProjectResponse])
def get_projects(
    status: Optional[str] = Query(None),
    priority: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    projects = ProjectRepository.get_all(db)

    if status:
        projects = [p for p in projects if p.status == status]

    if priority:
        projects = [p for p in projects if p.priority == priority]

    return projects


@router.get("/{project_id}", response_model=ProjectResponse)
def get_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    project = ProjectRepository.get_by_id(db, project_id)

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return project


@router.put("/{project_id}", response_model=ProjectResponse)
def update_project(
    project_id: int,
    updated: ProjectUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    project = ProjectRepository.get_by_id(db, project_id)

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    project.name = updated.name
    project.description = updated.description
    project.status = updated.status
    project.priority = updated.priority

    db.commit()
    db.refresh(project)

    return project


@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    project = ProjectRepository.get_by_id(db, project_id)

    if not project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    ProjectRepository.delete(db, project)

    return {"message": "Project deleted successfully"}