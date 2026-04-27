from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from backend.db import crud
from backend.db.database import get_db
from backend.schemas.appointment_schema import AppointmentCreate, AppointmentRead, AppointmentUpdate

router = APIRouter(prefix="/appointment", tags=["appointment"])


@router.post("/", response_model=AppointmentRead, status_code=status.HTTP_201_CREATED)
async def create_appointment(payload: AppointmentCreate, db: Session = Depends(get_db)):
    return crud.create_appointment(db, payload)


@router.get("/", response_model=list[AppointmentRead])
async def list_appointments(user_id: int | None = Query(default=None), db: Session = Depends(get_db)):
    return crud.list_appointments(db, user_id=user_id)


@router.put("/{appointment_id}", response_model=AppointmentRead)
async def update_appointment(appointment_id: int, payload: AppointmentUpdate, db: Session = Depends(get_db)):
    updated = crud.update_appointment(db, appointment_id, payload)
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Appointment not found")
    return updated


@router.delete("/{appointment_id}")
async def delete_appointment(appointment_id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_appointment(db, appointment_id)
    if not deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Appointment not found")
    return {"deleted": True}
