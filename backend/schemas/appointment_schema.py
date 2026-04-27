from datetime import datetime

from pydantic import BaseModel


class AppointmentCreate(BaseModel):
    user_id: int
    date: datetime
    doctor: str
    issue: str


class AppointmentUpdate(BaseModel):
    date: datetime | None = None
    doctor: str | None = None
    issue: str | None = None


class AppointmentRead(BaseModel):
    id: int
    user_id: int
    date: datetime
    doctor: str
    issue: str

    class Config:
        from_attributes = True
