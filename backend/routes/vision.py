from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile

from backend.core.config import settings
from backend.services.vision_service import analyze_image

router = APIRouter(prefix="/vision", tags=["vision"])


@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    suffix = Path(file.filename).suffix.lower()
    if suffix not in {".png", ".jpg", ".jpeg", ".webp", ".pdf"}:
        raise HTTPException(status_code=400, detail="Supported formats: PNG, JPG, JPEG, WEBP, PDF")

    upload_path = Path(settings.upload_dir)
    upload_path.mkdir(parents=True, exist_ok=True)

    target = upload_path / f"{uuid4().hex}_{file.filename}"
    content = await file.read()
    target.write_bytes(content)

    if suffix == ".pdf":
        return {
            "condition": "Document uploaded",
            "confidence": 0.65,
            "suggestion": "Use /chatbot/upload-doc for RAG indexing and contextual Q&A.",
        }

    return analyze_image(str(target))
