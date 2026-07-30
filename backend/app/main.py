from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.meeting import router as meeting_router
from app.api.auth import router as auth_router
from app.database.database import engine
from app.database.base import Base

from app.models.user import User
from app.models.project import Project

app = FastAPI(
    title="AI Project Management Agent API",
    version="1.0.0"
)

# ✅ Create database tables
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meeting_router)
app.include_router(auth_router)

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