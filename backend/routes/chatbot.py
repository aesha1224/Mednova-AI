from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile
from pydantic import BaseModel

from backend.core.config import settings
from backend.services.chatbot_service import chatbot_service
from backend.services.rag_service import rag_service

router = APIRouter(prefix="/chatbot", tags=["chatbot"])


class ChatRequest(BaseModel):
    session_id: str
    message: str
    use_rag: bool = True


class ChatResponse(BaseModel):
    session_id: str
    answer: str


@router.post("/message", response_model=ChatResponse)
async def send_message(payload: ChatRequest):
    answer = await chatbot_service.reply(payload.session_id, payload.message, payload.use_rag)
    return {"session_id": payload.session_id, "answer": answer}


@router.post("/upload-doc")
async def upload_document(file: UploadFile = File(...)):
    suffix = Path(file.filename).suffix.lower()
    if suffix not in {".pdf", ".txt", ".md"}:
        raise HTTPException(status_code=400, detail="Only PDF, TXT, and MD files are supported")

    upload_path = Path(settings.upload_dir)
    upload_path.mkdir(parents=True, exist_ok=True)

    target = upload_path / f"{uuid4().hex}_{file.filename}"
    data = await file.read()
    target.write_bytes(data)

    chunk_count = rag_service.ingest_file(str(target))
    return {
        "filename": file.filename,
        "stored_as": str(target),
        "chunks": chunk_count,
        "rag_ready": rag_service.available,
        "rag_error": rag_service.error_message if not rag_service.available else "",
    }
