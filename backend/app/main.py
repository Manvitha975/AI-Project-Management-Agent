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