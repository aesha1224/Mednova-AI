from collections import defaultdict

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

from backend.core.config import settings
from backend.services.rag_service import rag_service

SYSTEM_PROMPT = (
    "You are MedNova AI, a supportive mental health assistant. "
    "Be empathetic, avoid diagnosis claims, and suggest seeking licensed professionals for emergencies."
)


class ChatbotService:
    def __init__(self) -> None:
        self.history: dict[str, list] = defaultdict(list)

    def _get_model(self):
        if not settings.groq_api_key:
            return None
        try:
            from langchain_groq import ChatGroq

            return ChatGroq(api_key=settings.groq_api_key, model="llama-3.1-8b-instant", temperature=0.4)
        except Exception:
            return None

    async def reply(self, session_id: str, message: str, use_rag: bool = True) -> str:
        context_block = ""
        if use_rag:
            docs = rag_service.search(message, k=2)
            context_block = "\n\n".join(doc.page_content[:500] for doc in docs)

        model = self._get_model()
        history = self.history[session_id]

        if model is None:
            answer = (
                "I can help with supportive guidance. Configure GROQ_API_KEY in .env for full LLM responses. "
                f"You said: {message}"
            )
            history.extend([HumanMessage(content=message), AIMessage(content=answer)])
            return answer

        messages = [SystemMessage(content=SYSTEM_PROMPT)]
        if context_block:
            messages.append(SystemMessage(content=f"Relevant medical context:\n{context_block}"))

        messages.extend(history[-8:])
        messages.append(HumanMessage(content=message))

        response = await model.ainvoke(messages)
        answer = response.content if isinstance(response.content, str) else str(response.content)
        history.extend([HumanMessage(content=message), AIMessage(content=answer)])
        return answer


chatbot_service = ChatbotService()
