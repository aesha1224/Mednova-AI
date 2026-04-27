from datetime import datetime, timedelta
from hashlib import sha256
import hmac

from backend.core.config import settings


def hash_password(password: str) -> str:
    return sha256(password.encode("utf-8")).hexdigest()


def verify_password(password: str, hashed_password: str) -> bool:
    calculated = hash_password(password)
    return hmac.compare_digest(calculated, hashed_password)


def create_access_token(subject: str, expires_minutes: int = 60) -> dict:
    expires_at = datetime.utcnow() + timedelta(minutes=expires_minutes)
    token_seed = f"{subject}:{expires_at.isoformat()}:{settings.secret_key}"
    token = sha256(token_seed.encode("utf-8")).hexdigest()
    return {"access_token": token, "token_type": "bearer", "expires_at": expires_at.isoformat()}
