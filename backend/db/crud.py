from sqlalchemy.orm import Session

from backend.core.security import hash_password, verify_password
from backend.models.appointment import Appointment
from backend.models.user import User
from backend.schemas.appointment_schema import AppointmentCreate, AppointmentUpdate
from backend.schemas.user_schema import UserRegister


def create_user(db: Session, payload: UserRegister) -> User:
    user = User(name=payload.name, email=payload.email, password=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.query(User).filter(User.email == email).first()


def authenticate_user(db: Session, email: str, password: str) -> User | None:
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not verify_password(password, user.password):
        return None
    return user


def create_appointment(db: Session, payload: AppointmentCreate) -> Appointment:
    appt = Appointment(**payload.model_dump())
    db.add(appt)
    db.commit()
    db.refresh(appt)
    return appt


def list_appointments(db: Session, user_id: int | None = None) -> list[Appointment]:
    query = db.query(Appointment)
    if user_id is not None:
        query = query.filter(Appointment.user_id == user_id)
    return query.order_by(Appointment.date.asc()).all()


def get_appointment(db: Session, appointment_id: int) -> Appointment | None:
    return db.query(Appointment).filter(Appointment.id == appointment_id).first()


def update_appointment(db: Session, appointment_id: int, payload: AppointmentUpdate) -> Appointment | None:
    appointment = get_appointment(db, appointment_id)
    if not appointment:
        return None

    data = payload.model_dump(exclude_unset=True)
    for key, value in data.items():
        setattr(appointment, key, value)

    db.commit()
    db.refresh(appointment)
    return appointment


def delete_appointment(db: Session, appointment_id: int) -> bool:
    appointment = get_appointment(db, appointment_id)
    if not appointment:
        return False
    db.delete(appointment)
    db.commit()
    return True
