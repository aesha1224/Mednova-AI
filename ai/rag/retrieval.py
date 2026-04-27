from qdrant_client import QdrantClient


def get_qdrant_client(path: str = "data/processed/qdrant") -> QdrantClient:
    return QdrantClient(path=path)
