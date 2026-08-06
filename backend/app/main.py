from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.meeting import router as meeting_router
from app.api.auth import router as auth_router
from app.database.database import engine
from app.database.base import Base
from app.api.projects import router as project_router
from app.models.user import User
from app.models.project import Project
from app.models.meeting import Meeting
from app.api.dashboard import router as dashboard_router
from app.models.raid import Raid
from app.api.copilot import router as copilot_router
from app.models.action_item import ActionItem
from app.api.action_items import router as action_router
from app.api.raid import router as raid_router
from app.api.ai import router as ai_router
from app.api.reports import router as reports_router
from app.api.search import router as search_router

app = FastAPI(
    title="AI Project Management Agent API",
    version="1.0.0"
)

# ✅ Create database tables
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meeting_router)
app.include_router(auth_router)
app.include_router(project_router)
app.include_router(dashboard_router)
app.include_router(copilot_router)
app.include_router(action_router)
app.include_router(raid_router)
app.include_router(ai_router)
app.include_router(reports_router)
app.include_router(search_router)

@app.get("/")
def root():
    return {
        "message": "AI Project Management Agent API Running 🚀"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }