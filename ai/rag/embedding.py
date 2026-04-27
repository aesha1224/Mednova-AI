from langchain_huggingface import HuggingFaceEmbeddings


model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")


def embed_documents(chunks: list[str]) -> list[list[float]]:
    return model.embed_documents(chunks)
