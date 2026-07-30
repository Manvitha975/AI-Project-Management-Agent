from fastapi import FastAPI
from app.api.meeting import router as meeting_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Project Management Agent API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meeting_router)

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