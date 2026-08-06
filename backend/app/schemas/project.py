from pydantic import BaseModel
from datetime import datetime


class ProjectCreate(BaseModel):
    name: str
    description: str
    status: str = "Planning"
    priority: str = "Medium"


class ProjectUpdate(BaseModel):
    name: str
    description: str
    status: str
    priority: str


class ProjectResponse(BaseModel):
    id: int
    name: str
    description: str
    status: str
    priority: str
    owner_id: int
    created_at: datetime

    class Config:
        from_attributes = True