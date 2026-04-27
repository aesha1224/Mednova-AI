# MedNova AI

Full-stack AI-powered healthcare app with Next.js frontend and FastAPI backend.

## Tech Stack
- Frontend: Next.js (pages router), Tailwind CSS, Axios
- Backend: FastAPI, SQLAlchemy, SQLite
- AI: LangChain, sentence-transformers (all-MiniLM-L6-v2), Qdrant, Groq (LLaMA 3)

## Project Structure
- frontend/: UI pages and reusable components
- backend/: API routes, services, models, schemas, DB layer
- ai/: RAG helper modules and prompt files
- data/: uploads and vector storage data

## Backend Setup
1. Create virtual environment:
   python -m venv .venv
2. Activate it:
   .venv\\Scripts\\Activate.ps1
3. Install dependencies:
   pip install -r requirements.txt
4. Run API:
   uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

## Frontend Setup
1. Open a second terminal:
   cd frontend
2. Install dependencies:
   npm install
3. Optional: create frontend/.env.local with:
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
4. Run frontend:
   npm run dev

## Default API Routes
- /auth/register
- /auth/login
- /appointment/
- /chatbot/message
- /chatbot/upload-doc
- /health/plan
- /vision/analyze

## Notes
- SQLite database file is created as mednova.db at project root.
- If GROQ_API_KEY is empty, chatbot responds with a local fallback message.
- Vision analysis includes placeholder logic so the app works without external APIs.
- UI features modern dark theme with purple-to-cyan gradient colors for AI SaaS aesthetic.
