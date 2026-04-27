from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.core.config import settings
from backend.db.database import Base, engine
from backend.models.appointment import Appointment  # noqa: F401
from backend.models.user import User  # noqa: F401
from backend.routes.appointment import router as appointment_router
from backend.routes.auth import router as auth_router
from backend.routes.chatbot import router as chatbot_router
from backend.routes.health import router as health_router
from backend.routes.vision import router as vision_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "MedNova AI backend is running"}


app.include_router(auth_router)
app.include_router(appointment_router)
app.include_router(chatbot_router)
app.include_router(health_router)
app.include_router(vision_router)
