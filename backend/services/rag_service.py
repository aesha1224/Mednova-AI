from pathlib import Path
from typing import Iterable

from backend.core.config import settings


class RAGService:
    def __init__(self) -> None:
        self.available = True
        self.error_message = ""
        self.embeddings = None
        self.client = None
        self.vector_store = None

        try:
            from langchain_huggingface import HuggingFaceEmbeddings
            from langchain_qdrant import QdrantVectorStore
            from qdrant_client import QdrantClient
            from qdrant_client.http.models import Distance, VectorParams

            self.embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

            if settings.qdrant_url:
                self.client = QdrantClient(url=settings.qdrant_url)
            else:
                self.client = QdrantClient(path="data/processed/qdrant")

            collections = [item.name for item in self.client.get_collections().collections]
            if settings.qdrant_collection not in collections:
                self.client.create_collection(
                    collection_name=settings.qdrant_collection,
                    vectors_config=VectorParams(size=384, distance=Distance.COSINE),
                )

            self.vector_store = QdrantVectorStore(
                client=self.client,
                collection_name=settings.qdrant_collection,
                embedding=self.embeddings,
            )
        except Exception as exc:
            self.available = False
            self.error_message = str(exc)

    def _load_file(self, file_path: Path):
        from langchain_community.document_loaders import PyPDFLoader, TextLoader

        suffix = file_path.suffix.lower()
        if suffix == ".pdf":
            loader = PyPDFLoader(str(file_path))
        else:
            loader = TextLoader(str(file_path), encoding="utf-8")
        return loader.load()

    def ingest_file(self, file_path: str) -> int:
        if not self.available or self.vector_store is None:
            return 0

        from langchain.text_splitter import RecursiveCharacterTextSplitter

        path = Path(file_path)
        documents = self._load_file(path)

        splitter = RecursiveCharacterTextSplitter(chunk_size=600, chunk_overlap=80)
        chunks = splitter.split_documents(documents)
        self.vector_store.add_documents(chunks)
        return len(chunks)

    def search(self, query: str, k: int = 3) -> Iterable:
        if not self.available or self.vector_store is None:
            return []
        return self.vector_store.similarity_search(query, k=k)


rag_service = RAGService()
